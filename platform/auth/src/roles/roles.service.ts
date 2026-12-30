import { note } from '../activity/security-log.ts'
import type { Visitor } from '../activity/visitor.ts'
import { endSessionsOf } from '../sessions/sessions.service.ts'
import type { Query, Settings } from '../settings.ts'
import type { Permission, Permissions } from './permissions.service.ts'

/** Why something wasn't done. roles.routes.ts turns it into a status. */
export type Refused = { error: 'not-found' | 'not-allowed' | 'protected' | 'code-taken' | 'own-role' | 'own-account' }

/** The admin doing it, for the security log. */
export type By = { id: string; visitor: Visitor }

type NewRole = { roleCode: string; displayName: string; description?: string | null; isActive?: boolean }
type NewPermission = { permissionCode: string; displayName: string; description?: string | null; module?: string | null; isActive?: boolean }

const role = (r: any) => ({ roleId: Number(r.role_id), roleCode: r.role_code, displayName: r.display_name, description: r.description, isActive: r.is_active })
const permission = (p: any) => ({
  permissionId: Number(p.permission_id), permissionCode: p.permission_code, displayName: p.display_name, description: p.description, module: p.module, isActive: p.is_active,
})

const columns = { displayName: 'display_name', description: 'description', isActive: 'is_active', module: 'module' }

const isUserId = (id: string) => /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)
const NOT_FOUND: Refused = { error: 'not-found' }
const DONE = { ok: true }

/** The rules and SQL for roles and permissions. It expects values that roles.routes.ts has already checked. */
export function createRoles({ database }: Settings, { permissionsOf }: Permissions) {
  /** Saves a change together with its line in the security log. */
  const save = <T>(by: By, action: 'role-changed' | 'permission-changed', reason: string, work: (db: Query) => Promise<T | undefined>) =>
    database.transaction(async (db) => {
      const result = await work(db)
      if (result) await note(db, action, null, by.visitor, reason, by.id)
      return result
    })

  /** Changes only the fields that were sent. The column names come from the list above, never from the request. */
  async function change(db: Query, table: 'roles' | 'permissions', key: 'role_id' | 'permission_id', id: number, body: Record<string, unknown>) {
    const fields = Object.keys(body) as (keyof typeof columns)[]
    const set = fields.map((f, i) => `${columns[f]} = $${i + 2}`).join(', ')
    return (await db.query(`update platform_auth.${table} set ${set}, updated_at = now() where ${key} = $1 returning *`, [id, ...fields.map((f) => body[f])])).rows[0]
  }

  /** Whether any of these roles allows something the giver lacks. ROLE_MANAGE can do anything, so nothing is above it. */
  async function areAbove(db: Query, roleIds: unknown[], allowed: Permission[]) {
    if (allowed.some((p) => p.permissionCode === 'ROLE_MANAGE')) return false
    const { rows } = await db.query('select count(*)::int as n from platform_auth.role_permissions where role_id = any($1::bigint[]) and permission_id <> all($2::bigint[])', [
      roleIds.filter(Boolean).map(Number), allowed.map((p) => p.permissionId),
    ])
    return rows[0].n > 0
  }

  // SUPER_ADMIN and auth's own permissions can't be switched off, or nobody could switch them on again.
  const isSuperAdmin = async (roleId: number) => (await database.query(`select from platform_auth.roles where role_id = $1 and role_code = 'SUPER_ADMIN'`, [roleId])).rows.length > 0
  const isOurs = async (permissionId: number) => (await database.query(`select from platform_auth.permissions where permission_id = $1 and module = 'AUTH'`, [permissionId])).rows.length > 0

  const allRoles = async () => (await database.query('select * from platform_auth.roles order by role_id')).rows.map(role)

  async function oneRole(roleId: number) {
    const found = (await database.query('select * from platform_auth.roles where role_id = $1', [roleId])).rows[0]
    if (!found) return NOT_FOUND
    const { rows } = await database.query(
      'select p.* from platform_auth.permissions p join platform_auth.role_permissions using (permission_id) where role_id = $1 order by permission_code',
      [roleId],
    )
    return { ...role(found), permissions: rows.map(permission) }
  }

  async function makeRole({ roleCode, displayName, description = null, isActive = true }: NewRole, by: By) {
    const made = await save(by, 'role-changed', `made ${roleCode}`, async (db) =>
      (await db.query(
        'insert into platform_auth.roles (role_code, display_name, description, is_active) values ($1, $2, $3, $4) on conflict (role_code) do nothing returning *',
        [roleCode, displayName, description, isActive],
      )).rows[0],
    )
    return made ? role(made) : ({ error: 'code-taken' } satisfies Refused)
  }

  async function changeRole(roleId: number, fields: Record<string, unknown>, by: By) {
    if (fields.isActive === false && (await isSuperAdmin(roleId))) return { error: 'protected' } satisfies Refused
    const changed = await save(by, 'role-changed', `role ${roleId}: ${Object.keys(fields)}`, (db) => change(db, 'roles', 'role_id', roleId, fields))
    return changed ? role(changed) : NOT_FOUND
  }

  async function addPermission(roleId: number, permissionId: number, by: By) {
    const ids = [roleId, permissionId]
    const found = await save(by, 'role-changed', `role ${roleId}: added permission ${permissionId}`, async (db) => {
      const { rows } = await db.query('select role_id, permission_id from platform_auth.roles, platform_auth.permissions where role_id = $1 and permission_id = $2', ids)
      if (rows[0]) await db.query('insert into platform_auth.role_permissions (role_id, permission_id) values ($1, $2) on conflict do nothing', ids)
      return rows[0]
    })
    return found ? DONE : NOT_FOUND
  }

  async function removePermission(roleId: number, permissionId: number, by: By) {
    if ((await isSuperAdmin(roleId)) && (await isOurs(permissionId))) return { error: 'protected' } satisfies Refused
    const removed = await save(by, 'role-changed', `role ${roleId}: removed permission ${permissionId}`, async (db) =>
      (await db.query('delete from platform_auth.role_permissions where role_id = $1 and permission_id = $2 returning id', [roleId, permissionId])).rows[0],
    )
    return removed ? DONE : NOT_FOUND
  }

  const allPermissions = async () => (await database.query('select * from platform_auth.permissions order by module nulls last, permission_code')).rows.map(permission)

  async function makePermission({ permissionCode, displayName, description = null, module = null, isActive = true }: NewPermission, by: By) {
    const made = await save(by, 'permission-changed', `made ${permissionCode}`, async (db) =>
      (await db.query(
        `insert into platform_auth.permissions (permission_code, display_name, description, module, is_active) values ($1, $2, $3, $4, $5)
         on conflict (permission_code) do nothing returning *`,
        [permissionCode, displayName, description, module, isActive],
      )).rows[0],
    )
    return made ? permission(made) : ({ error: 'code-taken' } satisfies Refused)
  }

  async function changePermission(permissionId: number, fields: Record<string, unknown>, by: By) {
    if (('module' in fields || fields.isActive === false) && (await isOurs(permissionId))) return { error: 'protected' } satisfies Refused
    const changed = await save(by, 'permission-changed', `permission ${permissionId}: ${Object.keys(fields)}`, (db) => change(db, 'permissions', 'permission_id', permissionId, fields))
    return changed ? permission(changed) : NOT_FOUND
  }

  /** Finds one person, so an admin can get the id the next three need. */
  async function findPerson(email: string) {
    const { rows } = await database.query(
      'select user_id, name, email, u.is_active, role_code from platform_auth.users u left join platform_auth.roles using (role_id) where lower(email) = lower($1)',
      [email],
    )
    return rows.map((u) => ({ id: u.user_id, name: u.name, email: u.email, isActive: u.is_active, roleCode: u.role_code }))
  }

  const permissionsOfPerson = async (userId: string) => (isUserId(userId) ? permissionsOf(userId) : NOT_FOUND)

  /** Gives a role, or takes it away with null. */
  async function giveRole(userId: string, roleId: number | null, by: By): Promise<typeof DONE | Refused> {
    if (!isUserId(userId)) return NOT_FOUND
    if (userId === by.id) return { error: 'own-role' } // so nobody raises themselves, or locks themselves out
    const allowed = await permissionsOf(by.id) // before the transaction, which must use only its own connection
    return database.transaction(async (db) => {
      const person = (await db.query('select role_id from platform_auth.users where user_id = $1 for update', [userId])).rows[0]
      const next = roleId && (await db.query('select role_code from platform_auth.roles where role_id = $1', [roleId])).rows[0]
      if (!person || (roleId && !next)) return NOT_FOUND
      // Without ROLE_MANAGE, neither the old role nor the new one may allow more than the giver has.
      if (await areAbove(db, [person.role_id, roleId], allowed)) return { error: 'not-allowed' }
      await db.query('update platform_auth.users set role_id = $2, updated_at = now() where user_id = $1', [userId, roleId])
      await note(db, next ? 'role-added' : 'role-removed', userId, by.visitor, next ? next.role_code : undefined, by.id)
      return DONE
    })
  }

  /** Stops someone from logging in and ends their logins, or lets them in again. Nothing of theirs is deleted. */
  async function switchPerson(userId: string, isActive: boolean, by: By): Promise<typeof DONE | Refused> {
    if (!isUserId(userId)) return NOT_FOUND
    if (userId === by.id) return { error: 'own-account' }
    const allowed = await permissionsOf(by.id)
    return database.transaction(async (db) => {
      const person = (await db.query('select role_id, is_active from platform_auth.users where user_id = $1 for update', [userId])).rows[0]
      if (!person) return NOT_FOUND
      if (await areAbove(db, [person.role_id], allowed)) return { error: 'not-allowed' }
      if (person.is_active === isActive) return DONE
      await db.query('update platform_auth.users set is_active = $2, updated_at = now() where user_id = $1', [userId, isActive])
      await note(db, isActive ? 'account-switched-on' : 'account-switched-off', userId, by.visitor, undefined, by.id)
      if (!isActive) await endSessionsOf(db, userId, by.visitor, { doneBy: by.id })
      return DONE
    })
  }

  return {
    allRoles, oneRole, makeRole, changeRole, addPermission, removePermission,
    allPermissions, makePermission, changePermission,
    findPerson, permissionsOfPerson, giveRole, switchPerson,
  }
}
