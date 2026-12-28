import { Hono, type Context } from 'hono'
import { visitorOf } from '../activity/visitor.ts'
import type { SessionGuards } from '../sessions/sessions.guard.ts'
import type { AuthEnv } from '../sessions/sessions.service.ts'
import type { Settings } from '../settings.ts'
import { createPermissionGuards } from './permissions.guard.ts'
import type { Permissions } from './permissions.service.ts'
import { createRoles, type By, type Refused } from './roles.service.ts'

// Each says whether a typed value can be used. Codes are left out of changes, because they never change.
const isCode = (v: unknown) => typeof v === 'string' && /^[A-Z][A-Z0-9_]{0,99}$/.test(v)
const isName = (v: unknown) => typeof v === 'string' && v.trim() !== '' && /^[^\p{Cc}]{1,150}$/u.test(v)
const isText = (v: unknown) => v === null || (typeof v === 'string' && v.length <= 1000 && !v.includes('\0'))
const changes = { displayName: isName, description: isText, isActive: (v: unknown) => typeof v === 'boolean' }

type Checks = Record<string, (v: unknown) => boolean>

/** Reads the request. Every field in it must be known and right, and the needed ones must be there. */
async function read(c: Context, checks: Checks, needed: string[] = []): Promise<{ body: Record<string, any> } | { wrong: string }> {
  const body = (await c.req.json().catch(() => null)) as Record<string, any> | null
  if (!body || typeof body !== 'object' || Array.isArray(body) || !Object.keys(body).length) return { wrong: 'body' }
  const wrong = needed.find((f) => !(f in body)) ?? Object.keys(body).find((f) => !Object.hasOwn(checks, f) || !checks[f](body[f]))
  return wrong ? { wrong } : { body }
}

const idOf = (c: Context, name: string) => (/^\d{1,15}$/.test(c.req.param(name) ?? '') ? Number(c.req.param(name)) : 0) // no row has id 0

const statusOf = { 'not-found': 404, 'not-allowed': 403, protected: 409, 'code-taken': 409, 'own-role': 409, 'own-account': 409 } as const
const wrongField = (c: Context, field: string) => c.json({ error: 'wrong-field', field }, 400)

/** Sends the result, or the reason it wasn't done with the right status. */
const answer = (c: Context, result: object | Refused, status: 200 | 201 = 200) =>
  'error' in result ? c.json(result, statusOf[(result as Refused).error]) : c.json(result, status)

/** The addresses for managing roles and permissions. There is no delete: switch things off with isActive. */
export function roleRoutes(settings: Settings, guards: SessionGuards, permissions: Permissions) {
  const roles = createRoles(settings, permissions)
  const { need } = createPermissionGuards(guards, permissions)
  const by = (c: Context<AuthEnv>): By => ({ id: c.get('user').id, visitor: visitorOf(c, settings) })
  /** Only a module from the application's list, or none. AUTH is never in it: that is for the permissions auth brings itself. */
  const isModule = (v: unknown) => v === null || settings.permissionModules.includes(v as string)

  const routes = new Hono<AuthEnv>()

  routes.get('/roles', need('ROLE_VIEW'), async (c) => c.json(await roles.allRoles()))
  routes.get('/roles/:roleId', need('ROLE_VIEW'), async (c) => answer(c, await roles.oneRole(idOf(c, 'roleId'))))

  routes.post('/roles', need('ROLE_MANAGE'), async (c) => {
    const typed = await read(c, { roleCode: isCode, ...changes }, ['roleCode', 'displayName'])
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    return answer(c, await roles.makeRole(typed.body as Parameters<typeof roles.makeRole>[0], by(c)), 201)
  })

  routes.patch('/roles/:roleId', need('ROLE_MANAGE'), async (c) => {
    const typed = await read(c, changes)
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    return answer(c, await roles.changeRole(idOf(c, 'roleId'), typed.body, by(c)))
  })

  routes.put('/roles/:roleId/permissions/:permissionId', need('ROLE_MANAGE'), async (c) =>
    answer(c, await roles.addPermission(idOf(c, 'roleId'), idOf(c, 'permissionId'), by(c))))
  routes.delete('/roles/:roleId/permissions/:permissionId', need('ROLE_MANAGE'), async (c) =>
    answer(c, await roles.removePermission(idOf(c, 'roleId'), idOf(c, 'permissionId'), by(c))))

  routes.get('/permissions', need('ROLE_VIEW'), async (c) => c.json(await roles.allPermissions()))

  routes.post('/permissions', need('ROLE_MANAGE'), async (c) => {
    const typed = await read(c, { permissionCode: isCode, module: isModule, ...changes }, ['permissionCode', 'displayName'])
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    return answer(c, await roles.makePermission(typed.body as Parameters<typeof roles.makePermission>[0], by(c)), 201)
  })

  routes.patch('/permissions/:permissionId', need('ROLE_MANAGE'), async (c) => {
    const typed = await read(c, { module: isModule, ...changes })
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    return answer(c, await roles.changePermission(idOf(c, 'permissionId'), typed.body, by(c)))
  })

  routes.get('/users', need('USER_ROLE_ASSIGN'), async (c) => c.json(await roles.findPerson((c.req.query('email') ?? '').trim().replaceAll('\0', ''))))
  routes.get('/users/:userId/permissions', need('ROLE_VIEW'), async (c) => answer(c, await roles.permissionsOfPerson(c.req.param('userId'))))

  routes.put('/users/:userId/role', need('USER_ROLE_ASSIGN'), async (c) => {
    const typed = await read(c, { roleId: (v) => v === null || (Number.isSafeInteger(v) && (v as number) > 0) }, ['roleId'])
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    return answer(c, await roles.giveRole(c.req.param('userId').toLowerCase(), typed.body.roleId, by(c)))
  })

  routes.put('/users/:userId/active', need('USER_SWITCH_OFF'), async (c) => {
    const typed = await read(c, { isActive: changes.isActive }, ['isActive'])
    if ('wrong' in typed) return wrongField(c, typed.wrong)
    return answer(c, await roles.switchPerson(c.req.param('userId').toLowerCase(), typed.body.isActive, by(c)))
  })

  // For the application's own screens, such as hiding a button. The backend still checks every request.
  routes.get('/me/permissions', guards.requireUserNow, async (c) => c.json(await permissions.permissionsOf(c.get('user').id)))
  routes.get('/me/permissions/:permissionCode', guards.requireUserNow, async (c) =>
    c.json({ allowed: await permissions.hasPermission(c.get('user').id, c.req.param('permissionCode')) }))

  return routes
}
