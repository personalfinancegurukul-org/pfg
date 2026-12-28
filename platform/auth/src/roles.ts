import { Hono, type Context } from 'hono'
import { defineMiddleware } from 'hono/handler'
import { note } from './log.ts'
import type { createPermissions, Permission } from './permissions.ts'
import { endSessionsOf, type AuthEnv, type createSessions } from './sessions.ts'
import type { Query, Settings } from './settings.ts'
import { visitorOf } from './visitor.ts'

const role = (r: any) => ({ roleId: Number(r.role_id), roleCode: r.role_code, displayName: r.display_name, description: r.description, isActive: r.is_active })
const permission = (p: any) => ({
  permissionId: Number(p.permission_id), permissionCode: p.permission_code, displayName: p.display_name, description: p.description, module: p.module, isActive: p.is_active,
})

// Each says whether a typed value can be used. Codes are left out of changes, because they never change.
const isCode = (v: unknown) => typeof v === 'string' && /^[A-Z][A-Z0-9_]{0,99}$/.test(v)
const isName = (v: unknown) => typeof v === 'string' && v.trim() !== '' && /^[^\p{Cc}]{1,150}$/u.test(v)
const isText = (v: unknown) => v === null || (typeof v === 'string' && v.length <= 1000 && !v.includes('\0'))
const changes = { displayName: isName, description: isText, isActive: (v: unknown) => typeof v === 'boolean' }
const columns = { displayName: 'display_name', description: 'description', isActive: 'is_active', module: 'module' }

type Checks = Record<string, (v: unknown) => boolean>

/** Reads the request. Every field in it must be known and right, and the needed ones must be there. */
async function read(c: Context, checks: Checks, needed: string[] = []): Promise<{ body: Record<string, any> } | { wrong: string }> {
  const body = (await c.req.json().catch(() => null)) as Record<string, any> | null
  if (!body || typeof body !== 'object' || Array.isArray(body) || !Object.keys(body).length) return { wrong: 'body' }
  const wrong = needed.find((f) => !(f in body)) ?? Object.keys(body).find((f) => !Object.hasOwn(checks, f) || !checks[f](body[f]))
  return wrong ? { wrong } : { body }
}

const idOf = (c: Context, name: string) => (/^\d{1,15}$/.test(c.req.param(name) ?? '') ? Number(c.req.param(name)) : 0) // no row has id 0
const isUserId = (id: string) => /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(id)

/** The addresses for managing roles and permissions. There is no delete: switch things off with isActive. */
export function createRoles(settings: Settings, { requireUserNow }: ReturnType<typeof createSessions>, { hasPermission, permissionsOf }: ReturnType<typeof createPermissions>) {
  const { database, permissionModules } = settings
  /** Only a module from the application's list, or none. AUTH is never in it: that is for the permissions auth brings itself. */
  const isModule = (v: unknown) => v === null || permissionModules.includes(v as string)

  /** Logged in, checked in the database and not only in the JWT, and allowed. */
  const need = (permissionCode: string) =>
    defineMiddleware<AuthEnv>(async (c, next) =>
      requireUserNow(c, async () => {
        if (!(await hasPermission(c.get('user').id, permissionCode))) c.res = c.json({ error: 'not-allowed' }, 403)
        else await next()
      }),
    )

  /** Saves a change together with its line in the security log. */
  const save = <T>(c: Context<AuthEnv>, action: 'role-changed' | 'permission-changed', reason: string, work: (db: Query) => Promise<T | undefined>) =>
    database.transaction(async (db) => {
      const result = await work(db)
      if (result) await note(db, action, null, visitorOf(c, settings), reason, c.get('user').id)
      return result
    })

  /** Changes only the fields that were sent. The column names come from the list above, never from the request. */
  async function change(db: Query, table: 'roles' | 'permissions', key: 'role_id' | 'permission_id', id: number, body: Record<string, unknown>) {
    const fields = Object.keys(body) as (keyof typeof columns)[]
    const set = fields.map((f, i) => `${columns[f]} = $${i + 2}`).join(', ')
    return (await db.query(`update auth.${table} set ${set}, updated_at = now() where ${key} = $1 returning *`, [id, ...fields.map((f) => body[f])])).rows[0]
  }

  /** Whether any of these roles allows something the giver lacks. ROLE_MANAGE can do anything, so nothing is above it. */
  async function areAbove(db: Query, roleIds: unknown[], allowed: Permission[]) {
    if (allowed.some((p) => p.permissionCode === 'ROLE_MANAGE')) return false
    const { rows } = await db.query('select count(*)::int as n from auth.role_permissions where role_id = any($1::bigint[]) and permission_id <> all($2::bigint[])', [
      roleIds.filter(Boolean).map(Number), allowed.map((p) => p.permissionId),
    ])
    return rows[0].n > 0
  }

  const wrongField = (c: Context, field: string) => c.json({ error: 'wrong-field', field }, 400)
  const notFound = (c: Context) => c.json({ error: 'not-found' }, 404)

  const routes = new Hono<AuthEnv>()

  routes.get('/roles', need('ROLE_VIEW'), async (c) => c.json((await database.query('select * from auth.roles order by role_id')).rows.map(role)))

  routes.get('/roles/:roleId', need('ROLE_VIEW'), async (c) => {
    const found = (await database.query('select * from auth.roles where role_id = $1', [idOf(c, 'roleId')])).rows[0]
    if (!found) return notFound(c)
    const { rows } = await database.query(
      'select p.* from auth.permissions p join auth.role_permissions using (permission_id) where role_id = $1 order by permission_code',
      [found.role_id],
    )
    return c.json({ ...role(found), permissions: rows.map(permission) })
  })

  routes.post('/roles', need('ROLE_MANAGE'), async (c) => {
    const typed = await read(c, { roleCode: isCode, ...changes }, ['roleCode', 'displayName'])
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    const { roleCode, displayName, description = null, isActive = true } = typed.body
    const made = await save(c, 'role-changed', `made ${roleCode}`, async (db) =>
      (await db.query('insert into auth.roles (role_code, display_name, description, is_active) values ($1, $2, $3, $4) on conflict (role_code) do nothing returning *', [roleCode, displayName, description, isActive])).rows[0],
    )
    return made ? c.json(role(made), 201) : c.json({ error: 'code-taken' }, 409)
  })

  routes.patch('/roles/:roleId', need('ROLE_MANAGE'), async (c) => {
    const typed = await read(c, changes)
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    const id = idOf(c, 'roleId')
    if (typed.body.isActive === false && (await isSuperAdmin(id))) return c.json({ error: 'protected' }, 409)
    const changed = await save(c, 'role-changed', `role ${id}: ${Object.keys(typed.body)}`, (db) => change(db, 'roles', 'role_id', id, typed.body))
    return changed ? c.json(role(changed)) : notFound(c)
  })

  routes.put('/roles/:roleId/permissions/:permissionId', need('ROLE_MANAGE'), async (c) => {
    const ids = [idOf(c, 'roleId'), idOf(c, 'permissionId')]
    const found = await save(c, 'role-changed', `role ${ids[0]}: added permission ${ids[1]}`, async (db) => {
      const { rows } = await db.query('select role_id, permission_id from auth.roles, auth.permissions where role_id = $1 and permission_id = $2', ids)
      if (rows[0]) await db.query('insert into auth.role_permissions (role_id, permission_id) values ($1, $2) on conflict do nothing', ids)
      return rows[0]
    })
    return found ? c.json({ ok: true }) : notFound(c)
  })

  routes.delete('/roles/:roleId/permissions/:permissionId', need('ROLE_MANAGE'), async (c) => {
    const ids = [idOf(c, 'roleId'), idOf(c, 'permissionId')]
    if ((await isSuperAdmin(ids[0])) && (await isOurs(ids[1]))) return c.json({ error: 'protected' }, 409)
    const removed = await save(c, 'role-changed', `role ${ids[0]}: removed permission ${ids[1]}`, async (db) =>
      (await db.query('delete from auth.role_permissions where role_id = $1 and permission_id = $2 returning id', ids)).rows[0],
    )
    return removed ? c.json({ ok: true }) : notFound(c)
  })

  routes.get('/permissions', need('ROLE_VIEW'), async (c) => c.json((await database.query('select * from auth.permissions order by module nulls last, permission_code')).rows.map(permission)))

  routes.post('/permissions', need('ROLE_MANAGE'), async (c) => {
    const typed = await read(c, { permissionCode: isCode, module: isModule, ...changes }, ['permissionCode', 'displayName'])
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    const { permissionCode, displayName, description = null, module = null, isActive = true } = typed.body
    const made = await save(c, 'permission-changed', `made ${permissionCode}`, async (db) =>
      (await db.query(
        `insert into auth.permissions (permission_code, display_name, description, module, is_active) values ($1, $2, $3, $4, $5)
         on conflict (permission_code) do nothing returning *`,
        [permissionCode, displayName, description, module, isActive],
      )).rows[0],
    )
    return made ? c.json(permission(made), 201) : c.json({ error: 'code-taken' }, 409)
  })

  routes.patch('/permissions/:permissionId', need('ROLE_MANAGE'), async (c) => {
    const typed = await read(c, { module: isModule, ...changes })
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    const id = idOf(c, 'permissionId')
    if (('module' in typed.body || typed.body.isActive === false) && (await isOurs(id))) return c.json({ error: 'protected' }, 409)
    const changed = await save(c, 'permission-changed', `permission ${id}: ${Object.keys(typed.body)}`, (db) => change(db, 'permissions', 'permission_id', id, typed.body))
    return changed ? c.json(permission(changed)) : notFound(c)
  })

  // Finds one person, so an admin can get the id the next two need.
  routes.get('/users', need('USER_ROLE_ASSIGN'), async (c) => {
    const { rows } = await database.query(
      'select public_id, name, email, u.is_active, role_code from auth.users u left join auth.roles using (role_id) where lower(email) = lower($1)',
      [(c.req.query('email') ?? '').trim().replaceAll('\0', '')],
    )
    return c.json(rows.map((u) => ({ id: u.public_id, name: u.name, email: u.email, isActive: u.is_active, roleCode: u.role_code })))
  })

  routes.get('/users/:userId/permissions', need('ROLE_VIEW'), async (c) => {
    const id = c.req.param('userId')
    return isUserId(id) ? c.json(await permissionsOf(id)) : notFound(c)
  })

  // Gives a role, or takes it away with roleId: null.
  routes.put('/users/:userId/role', need('USER_ROLE_ASSIGN'), async (c) => {
    const typed = await read(c, { roleId: (v) => v === null || (Number.isSafeInteger(v) && (v as number) > 0) }, ['roleId'])
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    const roleId: number | null = typed.body.roleId
    const giver = c.get('user').id
    const id = c.req.param('userId').toLowerCase()
    if (!isUserId(id)) return notFound(c)
    if (id === giver) return c.json({ error: 'own-role' }, 409) // so nobody raises themselves, or locks themselves out
    const allowed = await permissionsOf(giver) // before the transaction, which must use only its own connection

    const problem = await database.transaction(async (db) => {
      const person = (await db.query('select user_id, role_id from auth.users where public_id = $1 for update', [id])).rows[0]
      const next = roleId && (await db.query('select role_code from auth.roles where role_id = $1', [roleId])).rows[0]
      if (!person || (roleId && !next)) return 'not-found'
      // Without ROLE_MANAGE, neither the old role nor the new one may allow more than the giver has.
      if (await areAbove(db, [person.role_id, roleId], allowed)) return 'not-allowed'
      await db.query('update auth.users set role_id = $2, updated_at = now() where user_id = $1', [person.user_id, roleId])
      await note(db, next ? 'role-added' : 'role-removed', person.user_id, visitorOf(c, settings), next ? next.role_code : undefined, giver)
      return undefined
    })
    if (problem === 'not-found') return notFound(c)
    return problem ? c.json({ error: problem }, 403) : c.json({ ok: true })
  })

  // Stops someone from logging in and ends their logins, or lets them in again. Nothing of theirs is deleted.
  routes.put('/users/:userId/active', need('USER_SWITCH_OFF'), async (c) => {
    const typed = await read(c, { isActive: changes.isActive }, ['isActive'])
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    const { isActive } = typed.body
    const giver = c.get('user').id
    const id = c.req.param('userId').toLowerCase()
    if (!isUserId(id)) return notFound(c)
    if (id === giver) return c.json({ error: 'own-account' }, 409)
    const allowed = await permissionsOf(giver)
    const problem = await database.transaction(async (db) => {
      const person = (await db.query('select user_id, role_id, is_active from auth.users where public_id = $1 for update', [id])).rows[0]
      if (!person) return 'not-found'
      if (await areAbove(db, [person.role_id], allowed)) return 'not-allowed'
      if (person.is_active === isActive) return undefined
      const visitor = visitorOf(c, settings)
      await db.query('update auth.users set is_active = $2, updated_at = now() where user_id = $1', [person.user_id, isActive])
      await note(db, isActive ? 'account-switched-on' : 'account-switched-off', person.user_id, visitor, undefined, giver)
      if (!isActive) await endSessionsOf(db, person.user_id, visitor, { doneBy: giver })
      return undefined
    })
    if (problem === 'not-found') return notFound(c)
    return problem ? c.json({ error: problem }, 403) : c.json({ ok: true })
  })

  // For the application's own screens, such as hiding a button. The backend still checks every request.
  routes.get('/me/permissions', requireUserNow, async (c) => c.json(await permissionsOf(c.get('user').id)))
  routes.get('/me/permissions/:permissionCode', requireUserNow, async (c) => c.json({ allowed: await hasPermission(c.get('user').id, c.req.param('permissionCode')) }))

  // SUPER_ADMIN and auth's own permissions can't be switched off, or nobody could switch them on again.
  const isSuperAdmin = async (roleId: number) => (await database.query(`select from auth.roles where role_id = $1 and role_code = 'SUPER_ADMIN'`, [roleId])).rows.length > 0
  const isOurs = async (permissionId: number) => (await database.query(`select from auth.permissions where permission_id = $1 and module = 'AUTH'`, [permissionId])).rows.length > 0

  return routes
}
