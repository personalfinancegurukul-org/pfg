// What changes with the hosting: the visitor's IP and place, and the addresses in vercel.json.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { test } from 'node:test'
import { Hono } from 'hono'
import { placeOf, visitorIp } from '../apps/backend/src/hosting.ts'

const app = new Hono().get('/', (c) => c.json({ ip: visitorIp(c) ?? null, ...placeOf(c) }))
const ask = async (headers: Record<string, string>) => (await app.request('/', { headers })).json()
const fromVercel = { 'x-vercel-forwarded-for': '203.0.113.7', 'x-vercel-ip-country': 'IN', 'x-vercel-ip-country-region': 'MH' }

test('IP and place are read on Vercel, and never believed anywhere else', async (t) => {
  t.after(() => { delete process.env.VERCEL })
  assert.deepEqual(await ask(fromVercel), { ip: null, country: null, region: null })
  process.env.VERCEL = '1'
  assert.deepEqual(await ask(fromVercel), { ip: '203.0.113.7', country: 'India', region: 'Maharashtra' })
  assert.deepEqual(await ask({ 'x-forwarded-for': '1.2.3.4' }), { ip: null, country: null, region: null })
  assert.deepEqual(await ask({ 'x-vercel-ip-country': 'US', 'x-vercel-ip-country-region': 'CA' }), { ip: null, country: 'United States', region: 'CA' })
  assert.deepEqual(await ask({ 'x-vercel-ip-country': '%E0%A4%A', 'x-vercel-ip-country-region': 'ZZ' }), { ip: null, country: null, region: 'ZZ' })
})

test('one address opens all three apps, near the database', () => {
  const { regions, services, rewrites } = JSON.parse(readFileSync('vercel.json', 'utf8'))
  assert.deepEqual(regions, ['bom1']) // Mumbai
  assert.deepEqual(rewrites.map((r: any) => [r.source, r.destination.service]), [['/api/(.*)', 'backend'], ['/learn', 'webapp'], ['/learn/(.*)', 'webapp'], ['/(.*)', 'website']])
  assert.deepEqual(Object.values<any>(services).map((s) => s.root), ['apps/website', 'apps/webapp', 'apps/backend'])
  // Vercel keeps /learn in the address inside the web app, so its files must sit in a folder called learn, and code files must never get the empty page.
  assert.equal(services.webapp.outputDirectory, 'dist/site')
  assert.match(JSON.parse(readFileSync('apps/webapp/package.json', 'utf8')).scripts.build, /cp -R dist\/client dist\/site\/learn$/)
  const [{ source, destination }] = services.webapp.rewrites
  assert.equal(destination, '/learn/_shell.html')
  assert.deepEqual(['/learn/lesson/financial-health', '/learn/assets/index.js'].map((path) => new RegExp(`^${source}$`).test(path)), [true, false])
})

test('the road is the same on the website and in the web app', () => assert.equal(readFileSync('apps/website/lib/road.json', 'utf8'), readFileSync('packages/content/src/road.json', 'utf8')))

test('the live build gets every lesson file', () => {
  const listed = [...readFileSync('packages/content/src/lessons.ts', 'utf8').matchAll(/from '\.\/modules\/(.+?)'/g)].map(([, f]) => f)
  assert.deepEqual(listed, readdirSync('packages/content/src/modules').filter((f) => f.endsWith('.json')).sort())
})
