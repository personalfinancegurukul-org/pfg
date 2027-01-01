// The rules that keep the parts separate. If one fails, move the code; don't loosen the rule.
import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, normalize } from 'node:path'
import { test } from 'node:test'

const folders = (path: string) => readdirSync(path, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => join(path, e.name))
const json = (path: string) => JSON.parse(readFileSync(path, 'utf8'))
// apps/website (Next.js) isn't a workspace: it has its own npm install, so these rules skip it.
const workspaces = (json('package.json').workspaces as string[]).flatMap((w) => (w.endsWith('/*') ? folders(w.slice(0, -2)) : [w]))
const names = new Map(workspaces.map((w) => [json(`${w}/package.json`).name as string, w]))

const files = workspaces.flatMap((w) =>
  readdirSync(`${w}/src`, { recursive: true, encoding: 'utf8' })
    .filter((f) => /\.tsx?$/.test(f) && !f.endsWith('routeTree.gen.ts'))
    .map((f) => ({ home: w, path: join(w, 'src', f) })),
)

/** What a file imports: a project path for its own files, a package name for everything else. */
const imports = files.flatMap(({ home, path }) =>
  [...readFileSync(path, 'utf8').matchAll(/(?:from|import)\s*\(?\s*['"]([^'"]+)['"]/g)].map(([, to]) => ({
    home,
    path,
    to: to.startsWith('@/') ? join(home, 'src', to.slice(2)) : to.startsWith('.') ? normalize(join(dirname(path), to)) : to,
    own: /^(@\/|\.)/.test(to),
  })),
)
type Import = (typeof imports)[number]
const none = (bad: (i: Import) => unknown) => assert.deepEqual(imports.filter(bad).map((i) => `${i.path} imports ${i.to}`), [])
const library = (name: string) => name.split('/').slice(0, name.startsWith('@') ? 2 : 1).join('/')

test('no file reaches into another app or package by path', () => none((i) => i.own && !i.to.startsWith(`${i.home}/src/`)))

test('nothing imports an app', () => none((i) => names.get(library(i.to))?.startsWith('apps/')))

test('every app and package lists what it uses', () => {
  none((i) => {
    if (i.own || i.to.startsWith('node:')) return false
    const { dependencies, peerDependencies } = json(`${i.home}/package.json`)
    return !{ ...dependencies, ...peerDependencies }[library(i.to)]
  })
})

/** The part of a folder such as features/ that a path is in, or undefined. */
const part = (path: string, folder: string) => path.match(new RegExp(`/src/${folder}/([^/]+)`))?.[1]

test('backend modules use each other only through index.ts', () => {
  none((i) => i.home === 'apps/backend' && part(i.to, 'modules') && part(i.to, 'modules') !== part(i.path, 'modules') && !i.to.endsWith('/index.ts'))
})

test('only backend modules use the database', () => {
  none((i) => part(i.to, 'database') && !part(i.path, 'modules') && !part(i.path, 'database'))
})

test('quiz answers stay in the backend', () => none((i) => i.to === '@pfg/content/lessons' && i.home !== 'apps/backend'))

test('the platform never uses a product’s code', () => none((i) => i.home.startsWith('platform/') && i.to.startsWith('@pfg/')))

test('auth and each backend module own their tables and never touch another’s', () => {
  const owners = [...folders('platform').map((p) => [p, `platform_${p.split('/').at(-1)}`]), ...folders('apps/backend/src/modules').map((m) => [m, `pfg_${m.split('/').at(-1)}`])]
  const schemas = owners.map(([, own]) => own).join('|')
  const bad = owners.flatMap(([m, own]) => {
    if (!existsSync(`${m}/tables`)) return []
    return readdirSync(`${m}/tables`).flatMap((f) => {
      const sql = readFileSync(`${m}/tables/${f}`, 'utf8').replace(/--.*/g, '')
      const used = [...sql.matchAll(new RegExp(`\\b(${schemas}|public)\\s*\\.`, 'g'))].map(([, s]) => s)
      const bare = [...sql.matchAll(/\b(?:table|references)\s+(?:if (?:not )?exists\s+)?(\w+)(?![\w.])/gi)].map(([, t]) => t)
      const locked = [...sql.matchAll(/create table (\S+)/g)].map(([, t]) => t).filter((t) => !new RegExp(`alter table ${t}\\s+enable row level security`).test(sql)).map((t) => `no lock on ${t}`)
      return [...used.filter((s) => s !== own), ...bare, ...locked].map((s) => `${m}/tables/${f} uses ${s}`)
    })
  })
  assert.deepEqual(bad, [])
})

test('features never import each other', () => {
  none((i) => part(i.path, 'features') && part(i.to, 'features') && part(i.path, 'features') !== part(i.to, 'features'))
})

test('there is no junk drawer', () => {
  const all = workspaces.flatMap((w) => [w, ...readdirSync(`${w}/src`, { recursive: true, encoding: 'utf8' }).map((f) => `${w}/src/${f}`)])
  assert.deepEqual(all.filter((p) => /\/(utils?|common|helpers?|misc|shared)(\.tsx?)?$/i.test(p)), [])
})

test('every part and library has a reason in WHY.md', () => {
  const reasons = readFileSync('WHY.md', 'utf8').split('\n').filter((l) => l.startsWith('| `') && l.split('|').slice(2, 4).every((c) => c.trim()))
  const written = new Set(reasons.flatMap((l) => [...l.split('|')[1].matchAll(/`([^`]+)`/g)].map((m) => m[1])))
  const modules = folders('apps/backend/src/modules').map((m) => m.replace('apps/backend/src/', ''))
  const libraries = ['.', ...workspaces]
    .map((w) => json(`${w}/package.json`))
    .flatMap((p) => Object.keys({ ...p.dependencies, ...p.devDependencies }))
    .filter((l) => !names.has(l))
  assert.deepEqual([...new Set([...workspaces, ...modules, ...libraries])].filter((p) => !written.has(p)), [])
  for (const p of written) if (/^(apps|packages|platform)\//.test(p)) assert.ok(existsSync(p), `${p} is in WHY.md but doesn't exist`)
})

test('every lesson screen has the same bottom area', () => {
  const lesson = files.filter((f) => f.path.includes('/features/lesson/') && !f.path.endsWith('/Bottom.tsx')).map((f) => ({ path: f.path, text: readFileSync(f.path, 'utf8') }))
  assert.deepEqual(lesson.filter((f) => f.text.includes('"ls-bar"')).map((f) => f.path), [], 'use <Bottom>, not a bar of your own')
  const loose = lesson.flatMap((f) => (f.text.replace(/<Bottom>[\s\S]*?<\/Bottom>/g, '').match(/<button[^>]*className="ls-go"/g) ?? []).map(() => f.path))
  assert.deepEqual(loose, [], 'the main button goes inside <Bottom>')
})

test('“Coming soon” looks the same everywhere (docs/standards.html)', () => {
  const walk = (dir: string, end: RegExp) => readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((f) => end.test(f) && !/node_modules|\.next|^out\//.test(f)).map((f) => ({ path: join(dir, f), text: readFileSync(join(dir, f), 'utf8') }))
  const screens = [...walk('apps/webapp/src', /\.tsx$/), ...walk('apps/website/components', /\.tsx$/)]
  const own = screens.filter((f) => [...f.text.matchAll(/<(?:em|small|span|b|i)([^<>]*)>(?:Coming )?[Ss]oon</g)].some(([, tag]) => !tag.includes('coming-soon')))
  assert.deepEqual(own.map((f) => f.path), [], 'use <em className="coming-soon">')
  const label = (path: string) => [...readFileSync(path, 'utf8').matchAll(/^\.coming-soon \{.*\}$|--soon-\w+: ?#\w+/gm)].map(([s]) => s.replaceAll(' ', ''))
  assert.equal(label('packages/brand/src/brand.css').length, 4)
  assert.deepEqual(label('apps/website/app/globals.css').sort(), label('packages/brand/src/brand.css').sort(), 'the website keeps its own copy')
})

test('every service has its own guide, and the main readme links to it', () => {
  const main = readFileSync('readme.md', 'utf8')
  for (const guide of ['apps/website', 'apps/webapp', 'apps/backend', 'platform/auth', 'platform/visitors'].map((dir) => `${dir}/README.md`)) {
    assert.ok(readFileSync(guide, 'utf8').length > 500, `${guide} is empty`)
    assert.ok(main.includes(guide), `readme.md doesn't mention ${guide}`)
  }
})
