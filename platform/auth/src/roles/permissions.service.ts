import { note } from '../activity/security-log.ts'
import type { Settings } from '../settings.ts'

export type Permission = { permissionId: number; permissionCode: string; displayName: string; module: string | null }

export type Permissions = ReturnType<typeof createPermissions>

export function createPermissions({ database }: Settings) {
  /** Everything a person may do: the active permissions of their active role. Takes the id other modules know. */
  async function permissionsOf(userId: string): Promise<Permission[]> {
    const { rows } = await database.query(
      `select p.permission_id, p.permission_code, p.display_name, p.module
       from platform_auth.users u
       join platform_auth.roles r using (role_id)
       join platform_auth.role_permissions rp using (role_id)
       join platform_auth.permissions p using (permission_id)
       where u.user_id = $1 and u.is_active and r.is_active and p.is_active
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

  /**
   * Makes someone SUPER_ADMIN, and repairs that role if it was damaged. For a command on the server, never for an address:
   * it asks for no permission. False if no active person has checked that email.
   */
  const makeSuperAdmin = (email: string) =>
    database.transaction(async (db) => {
      const { rows } = await db.query(
        `update platform_auth.users set role_id = (select role_id from platform_auth.roles where role_code = 'SUPER_ADMIN'), updated_at = now()
         where lower(email) = lower($1) and email_verified_at is not null and is_active returning user_id`,
        [email.trim()],
      )
      if (!rows[0]) return false
      await db.query(`update platform_auth.roles set is_active = true where role_code = 'SUPER_ADMIN'`)
      await db.query(`update platform_auth.permissions set is_active = true where module = 'AUTH'`)
      await db.query(
        `insert into platform_auth.role_permissions (role_id, permission_id)
         select role_id, permission_id from platform_auth.roles, platform_auth.permissions where role_code = 'SUPER_ADMIN' and module = 'AUTH' on conflict do nothing`,
      )
      await note(db, 'role-added', rows[0].user_id, undefined, 'SUPER_ADMIN, by a command on the server')
      return true
    })

  return { permissionsOf, hasPermission, makeSuperAdmin }
}
