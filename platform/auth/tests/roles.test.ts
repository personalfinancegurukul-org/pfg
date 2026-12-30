import assert from 'node:assert/strict'
import { test, type TestContext } from 'node:test'
import { asha, origin, start } from './app.ts'

/** Asha is a Super Administrator, Ravi an ordinary user. */
async function office(t: TestContext) {
  const app = await start(t)
  const call = (cookie: string) => async (method: string, path: string, body?: object) => {
    const reply = await app.request(`/auth${path}`, { method, headers: { origin, cookie, 'content-type': 'application/json' }, body: body && JSON.stringify(body) })
    return { status: reply.status, body: (await reply.json()) as any }
  }
  const people = { asha, ravi: { ...asha, name: 'Ravi', email: 'ravi@example.com' }, meena: { ...asha, name: 'Meena', email: 'meena@example.com' } }
  const cookies = { asha: await app.join(people.asha), ravi: await app.join(people.ravi), meena: await app.join(people.meena) }
  await app.auth.makeSuperAdmin(asha.email)
  const as = { asha: call(cookies.asha), ravi: call(cookies.ravi), meena: call(cookies.meena), nobody: call('') }
  const idOf = async (name: keyof typeof people) => (await as.asha('GET', `/users?email=${people[name].email}`)).body[0].id as string
  const ids = { asha: await idOf('asha'), ravi: await idOf('ravi'), meena: await idOf('meena') }
  /** Makes a role with these permissions, making the ones that don't exist yet. */
  const makeRole = async (roleCode: string, ...codes: string[]) => {
    const { roleId } = (await as.asha('POST', '/roles', { roleCode, displayName: roleCode })).body
    for (const permissionCode of codes) {
      await as.asha('POST', '/permissions', { permissionCode, displayName: permissionCode })
      const { permissionId } = (await as.asha('GET', '/permissions')).body.find((p: any) => p.permissionCode === permissionCode)
      await as.asha('PUT', `/roles/${roleId}/permissions/${permissionId}`)
    }
    return roleId as number
  }
  const permissionId = async (code: string) => (await as.asha('GET', '/permissions')).body.find((p: any) => p.permissionCode === code).permissionId as number
  return { ...app, as, ids, cookies, makeRole, permissionId }
}

test('a role gives its permissions, until any part of it is switched off', async (t) => {
  const { auth, as, ids, cookies, makeRole, permissionId, send, db } = await office(t)
  const edit = async () => [await auth.hasPermission(ids.ravi, 'REPORT_EDIT'), (await send('/report', {}, { cookie: cookies.ravi })).status]
  assert.equal((await send('/report')).status, 401)
  assert.deepEqual(await edit(), [false, 403], 'no role, no permission')

  const manager = await makeRole('MANAGER', 'REPORT_EDIT', 'REPORT_VIEW')
  assert.equal((await as.asha('PUT', `/users/${ids.ravi}/role`, { roleId: manager })).status, 200)
  assert.deepEqual(await edit(), [true, 200])
  assert.deepEqual((await as.asha('GET', `/users/${ids.ravi}/permissions`)).body.map((p: any) => p.permissionCode), ['REPORT_EDIT', 'REPORT_VIEW'])
  assert.deepEqual((await as.ravi('GET', '/me/permissions/REPORT_EDIT')).body, { allowed: true })
  assert.deepEqual((await as.ravi('GET', '/me/permissions/USER_DELETE')).body, { allowed: false })

  const report = await permissionId('REPORT_EDIT')
  for (const [path, on] of [[`/roles/${manager}`, { isActive: true }], [`/permissions/${report}`, { isActive: true }]] as const) {
    assert.equal((await as.asha('PATCH', path, { isActive: false })).status, 200)
    assert.deepEqual(await edit(), [false, 403], `${path} is switched off`)
    await as.asha('PATCH', path, on)
    assert.deepEqual(await edit(), [true, 200])
  }
  await as.asha('PATCH', `/permissions/${report}`, { displayName: 'A new name' })
  assert.deepEqual(await edit(), [true, 200], 'the display name doesn’t matter')

  await db.exec(`update platform_auth.users set is_active = false where name = 'Ravi'`)
  assert.equal(await auth.hasPermission(ids.ravi, 'REPORT_EDIT'), false)
  await db.exec(`update platform_auth.users set is_active = true where name = 'Ravi'`)
  await as.asha('DELETE', `/roles/${manager}/permissions/${report}`)
  assert.deepEqual(await edit(), [false, 403])

  const log = console.error
  console.error = () => {}
  assert.equal(await auth.hasPermission('not an id', 'REPORT_EDIT'), false, 'an error means no')
  console.error = log
})

test('codes are unique and never change, and a permission can stand alone or be in many roles', async (t) => {
  const { as, makeRole, permissionId, rows } = await office(t)
  await as.asha('POST', '/permissions', { permissionCode: 'REPORT_EXPORT', displayName: 'Export', module: 'REPORT' })
  const id = await permissionId('REPORT_EXPORT')
  assert.equal((await rows(`select * from platform_auth.role_permissions where permission_id = ${id}`)).length, 0)

  assert.equal((await as.asha('POST', '/permissions', { permissionCode: 'REPORT_EXPORT', displayName: 'Again' })).status, 409)
  const staff = await makeRole('STAFF', 'REPORT_EXPORT')
  const manager = await makeRole('MANAGER', 'REPORT_EXPORT')
  assert.equal((await as.asha('POST', '/roles', { roleCode: 'STAFF', displayName: 'Again' })).status, 409)
  await as.asha('PUT', `/roles/${staff}/permissions/${id}`)
  assert.equal((await rows(`select * from platform_auth.role_permissions where permission_id = ${id}`)).length, 2, 'once in each role')

  for (const module of ['REPROT', 'report', 'AUTH', '', 1]) {
    assert.equal((await as.asha('PATCH', `/permissions/${id}`, { module })).status, 400, `${module} isn’t in the list`)
    assert.equal((await as.asha('POST', '/permissions', { permissionCode: 'NEW', displayName: 'New', module })).status, 400)
  }
  assert.equal((await as.asha('PATCH', `/permissions/${id}`, { module: 'USER' })).body.module, 'USER')
  assert.equal((await as.asha('PATCH', `/permissions/${id}`, { module: null })).body.module, null)

  assert.equal((await as.asha('PATCH', `/roles/${manager}`, { roleCode: 'BOSS' })).status, 400)
  assert.equal((await as.asha('PATCH', `/permissions/${id}`, { permissionCode: 'OTHER' })).status, 400)
  const bad: object[] = [{}, { roleCode: 'small', displayName: 'x' }, { roleCode: 'GOOD' }, { roleCode: 'GOOD', displayName: ' ' }, { roleCode: 'GOOD', displayName: 'x', toString: 1 }]
  for (const body of bad) assert.equal((await as.asha('POST', '/roles', body)).status, 400)
  for (const path of ['/roles/999', '/roles/abc', '/roles/1;drop']) assert.equal((await as.asha('GET', path)).status, 404)
  assert.equal((await as.asha('PUT', `/roles/${staff}/permissions/999`)).status, 404)
})

test('every role address needs the right permission', async (t) => {
  const { as, ids } = await office(t)
  const all: [string, string, object?][] = [
    ['GET', '/roles'], ['GET', '/roles/1'], ['POST', '/roles', {}], ['PATCH', '/roles/1', {}], ['PUT', '/roles/1/permissions/1'], ['DELETE', '/roles/1/permissions/1'],
    ['GET', '/permissions'], ['POST', '/permissions', {}], ['PATCH', '/permissions/1', {}],
    ['GET', '/users?email=asha@example.com'], ['GET', `/users/${ids.asha}/permissions`], ['PUT', `/users/${ids.ravi}/role`, { roleId: 1 }],
  ]
  for (const [method, path, body] of all) {
    assert.equal((await as.nobody(method, path, body)).status, 401, `${method} ${path}`)
    assert.equal((await as.ravi(method, path, body)).status, 403, `${method} ${path}`)
  }
})

test('nobody can raise themselves, or give more than they have', async (t) => {
  const { auth, as, ids, makeRole, rows } = await office(t)
  const helper = await makeRole('HELPER', 'USER_ROLE_ASSIGN', 'REPORT_VIEW')
  const viewer = await makeRole('VIEWER', 'REPORT_VIEW')
  const strong = await makeRole('STRONG', 'REPORT_VIEW', 'REPORT_DELETE')
  await as.asha('PUT', `/users/${ids.ravi}/role`, { roleId: helper })
  const give = async (person: keyof typeof ids, roleId: number | null) => (await as.ravi('PUT', `/users/${ids[person]}/role`, { roleId })).status

  assert.equal(await give('ravi', 1), 409, 'not to himself')
  assert.equal(await give('meena', 1), 403, 'not Super Administrator')
  assert.equal(await give('meena', strong), 403, 'not a role with something he lacks')
  assert.equal(await give('meena', viewer), 200)
  assert.equal(await give('asha', null), 403, 'he can’t take away a stronger role')
  assert.equal(await auth.hasPermission(ids.asha, 'ROLE_MANAGE'), true)

  // A switched-off permission still counts, because it could be switched on again later.
  const { permissionId } = (await as.asha('GET', `/roles/${strong}`)).body.permissions.find((p: any) => p.permissionCode === 'REPORT_DELETE')
  await as.asha('PATCH', `/permissions/${permissionId}`, { isActive: false })
  assert.equal(await give('meena', strong), 403)

  const [last] = await rows(`select e.action, e.reason, u.name as person, a.name as admin from platform_auth.security_events e join platform_auth.users u using (user_id) join platform_auth.users a on a.user_id = e.done_by where action = 'role-added' order by event_id desc limit 1`)
  assert.deepEqual(last, { action: 'role-added', reason: 'VIEWER', person: 'Meena', admin: 'Ravi' })
})

test('Super Administrator can’t be broken from the screens, and the command repairs it', async (t) => {
  const { auth, as, ids, permissionId, db } = await office(t)
  const manage = await permissionId('ROLE_MANAGE')
  assert.equal((await as.asha('PATCH', '/roles/1', { isActive: false })).status, 409)
  assert.equal((await as.asha('DELETE', `/roles/1/permissions/${manage}`)).status, 409)
  assert.equal((await as.asha('PATCH', `/permissions/${manage}`, { isActive: false })).status, 409)
  assert.equal((await as.asha('PATCH', `/permissions/${manage}`, { module: null })).status, 409)
  assert.equal((await as.asha('POST', '/permissions', { permissionCode: 'X', displayName: 'X', module: 'AUTH' })).status, 400)

  await db.exec('delete from platform_auth.role_permissions; update platform_auth.roles set is_active = false')
  assert.equal(await auth.hasPermission(ids.asha, 'ROLE_MANAGE'), false)
  assert.equal(await auth.makeSuperAdmin('ASHA@example.com'), true)
  assert.equal(await auth.hasPermission(ids.asha, 'ROLE_MANAGE'), true)
  assert.equal(await auth.makeSuperAdmin('nobody@example.com'), false)
})

test('an admin logged out elsewhere can’t change roles, even with a good JWT', async (t) => {
  const { auth, as, ids, cookies, get, request } = await office(t)
  const jwt = (await get('/mine', cookies.asha)).headers.get('set-cookie')!.split(';')[0]
  await auth.endAllSessions(ids.asha)
  const cookie = `${cookies.asha}; ${jwt}`
  assert.equal((await get('/mine', cookie)).status, 200, 'ordinary pages trust the JWT')
  assert.equal((await request('/auth/roles', { headers: { cookie } })).status, 401, 'roles don’t')
  assert.equal((await as.asha('GET', '/roles')).status, 401)
})
