import { defineMiddleware } from 'hono/handler'
import { note } from './log.ts'
import type { AuthEnv } from './sessions.ts'
import type { Settings } from './settings.ts'

export type Permission = { permissionId: number; permissionCode: string; displayName: string; module: string | null }

export function createPermissions({ database }: Settings) {
  /** Everything a person may do: the active permissions of their active role. Takes the id other modules know. */
  async function permissionsOf(userId: string): Promise<Permission[]> {
    const { rows } = await database.query(
      `select p.permission_id, p.permission_code, p.display_name, p.module
       from auth.users u
       join auth.roles r using (role_id)
       join auth.role_permissions rp using (role_id)
       join auth.permissions p using (permission_id)
       where u.public_id = $1 and u.is_active and r.is_active and p.is_active
       order by p.permission_code`,
      [userId],
    )
    return rows.map((p) => ({ permissionId: Number(p.permission_id), permissionCode: p.permission_code, displayName: p.display_name, module: p.module }))
  }

  /** Whether a person may do something. No role, anything switched off, an unknown code or an error means no. */
  async function hasPermission(userId: string, permissionCode: string) {
    try {
      return (await permissionsOf(userId)).some((p) => p.permissionCode === permissionCode)
    } catch (error) {
      console.error('Auth could not check a permission:', error instanceof Error ? error.message : 'unknown error')
      return false
    }
  }

  /** Put it after requireUser: .delete('/reports/:id', requirePermission('REPORT_DELETE'), ...) */
  const requirePermission = (permissionCode: string) =>
    defineMiddleware<AuthEnv>(async (c, next) => {
      const user = c.get('user')
      if (!user) return c.json({ error: 'not-logged-in' }, 401)
      if (!(await hasPermission(user.id, permissionCode))) return c.json({ error: 'not-allowed' }, 403)
      await next()
    })

  /**
   * Makes someone SUPER_ADMIN, and repairs that role if it was damaged. For a command on the server, never for an address:
   * it asks for no permission. False if no active person has checked that email.
   */
  const makeSuperAdmin = (email: string) =>
    database.transaction(async (db) => {
      const { rows } = await db.query(
        `update auth.users set role_id = (select role_id from auth.roles where role_code = 'SUPER_ADMIN'), updated_at = now()
         where lower(email) = lower($1) and email_verified_at is not null and is_active returning user_id`,
        [email.trim()],
      )
      if (!rows[0]) return false
      await db.query(`update auth.roles set is_active = true where role_code = 'SUPER_ADMIN'`)
      await db.query(`update auth.permissions set is_active = true where module = 'AUTH'`)
      await db.query(
        `insert into auth.role_permissions (role_id, permission_id)
         select role_id, permission_id from auth.roles, auth.permissions where role_code = 'SUPER_ADMIN' and module = 'AUTH' on conflict do nothing`,
      )
      await note(db, 'role-added', rows[0].user_id, undefined, 'SUPER_ADMIN, by a command on the server')
      return true
    })

  return { permissionsOf, hasPermission, requirePermission, makeSuperAdmin }
}
