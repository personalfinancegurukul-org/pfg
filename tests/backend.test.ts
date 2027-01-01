import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { type TestContext, test } from 'node:test'
import { PGlite } from '@electric-sql/pglite'
import { Hono } from 'hono'
import { modules } from '../packages/content/src/lessons.ts'
import { learningRoutes } from '../apps/backend/src/modules/learning/routes.ts'
import { createProgress } from '../apps/backend/src/modules/progress/progress.ts'
import { server } from '../apps/backend/src/server.ts'
import { settings } from '../apps/backend/src/settings.ts'

const asha = '00000000-0000-4000-8000-000000000001'
const ravi = '00000000-0000-4000-8000-000000000002'

const topics = modules.flatMap((f) => f.module.topics)
const live = topics.filter((l) => l.open).map((l) => l.id) // what people can take today
const first = modules[0].module.topics

/** The learning addresses with an empty database, and someone logged in. All of module 1.1 is open here, so the tests don't depend on what is live. */
async function start(t: TestContext) {
  for (const l of first) l.open = true
  const db = new PGlite()
  t.after(() => { for (const l of first) if (!live.includes(l.id)) delete l.open; return db.close() })
  const tables = 'apps/backend/src/modules/progress/tables'
  for (const file of readdirSync(tables).sort()) await db.exec(readFileSync(`${tables}/${file}`, 'utf8'))
  const routes = learningRoutes(createProgress(db))
  const as = (id: string) => new Hono<any>().use(async (c, next) => { c.set('user', { id }); await next() }).route('/', routes)
  const get = async (path: string, id = asha): Promise<any> => (await as(id).request(path)).json()
  const answer = (path: string, answers: unknown, id = asha) => as(id).request(`/lessons/${path}`, { method: 'POST', body: JSON.stringify({ answers }) })
  /** Answers every question of the lessons, right or wrong, so the next one opens. */
  const finish = async (...ids: string[]) => {
    for (const id of ids) for (const q of (await get(`/lessons/${id}`)).questions) assert.equal((await answer(`${id}/questions/${q.id}`, (q.items ?? [q]).map(() => 0))).status, 200)
  }
  return { db, learning: as(asha), get, answer, finish }
}

test('the backend answers', async () => {
  const reply = await server.request('/api/v1/status')
  assert.deepEqual([reply.status, await reply.json()], [200, { ok: true }])
})

test('a module needs login, and another website can’t send changes', async () => {
  assert.equal((await server.request('/api/v1/progress')).status, 401)
  assert.equal((await server.request('/api/v1/auth/sign-up', { method: 'POST', headers: { origin: 'https://evil.test' } })).status, 403)
})

test('the course overview has every level, needs login and holds no quiz answers', async (t) => {
  const { learning } = await start(t)
  assert.equal((await server.request('/api/v1/learn')).status, 401)
  const course = await (await learning.request('/')).json()
  assert.deepEqual(course.levels.map((l: any) => l.modules.length), [8, 8, 8, 8, 8, 8])
  const open = course.levels.flatMap((l: any) => l.modules).filter((m: any) => m.open)
  assert.ok(open.length > 0 && course.next.lessonId === open[0].lessons[0].id)
  assert.deepEqual(Object.keys(open[0].lessons[0]).sort(), ['done', 'id', 'locked', 'minutes', 'soon', 'subtitle', 'title'])
})

test('a lesson hides its answers until the person has answered', async (t) => {
  const { learning } = await start(t)
  const send = (path: string, body: unknown) => learning.request(path, { method: 'POST', body: JSON.stringify(body) })
  const page = await (await learning.request('/lessons/financial-health')).json()
  assert.deepEqual(page.questions.map((q: any) => Object.keys(q).sort().join()), ['choices,clue,hint,icons,id,items,question,type', ...Array(4).fill('clue,id,options,question,type')])
  for (const secret of ['"why"', '"answer"']) assert.ok(!JSON.stringify(page.questions).includes(secret)) // the story's game has its own reasons: it isn't marked
  const whys = first[0].stages.flatMap((s) => (s.type === 'quiz' ? s.items : [])).flatMap((q) => (q.type === 'choice' ? [q.why] : q.type === 'sort' ? q.items.map((i) => i.why) : []))
  assert.ok(whys.length === 8 && whys.every((w) => !JSON.stringify(page).includes(w)))
  assert.ok(page.questions[0].items.every((i: unknown) => typeof i === 'string'))

  assert.deepEqual((await (await send('/lessons/financial-health/questions/q4', { answers: [0] })).json()).right, [1])
  assert.deepEqual((await (await send('/lessons/financial-health/questions/sort-2', { answers: [0, 0, 0, 0] })).json()).right, [0, 0, 1, 2])
  for (const answers of [[], [3], [-1], ['1'], [0, 1], null]) assert.equal((await send('/lessons/financial-health/questions/q4', { answers })).status, 400)
  assert.equal((await send('/lessons/financial-health/questions/none', { answers: [0] })).status, 404)
})

test('a lesson of a closed module can’t be opened or answered', async (t) => {
  const { learning } = await start(t)
  const { levels } = await (await learning.request('/')).json()
  const closed = levels[0].modules[1].lessons[0].id
  assert.equal((await learning.request(`/lessons/${closed}`)).status, 404)
  assert.equal((await learning.request(`/lessons/${closed}/questions/q1`, { method: 'POST', body: '{"answers":[0]}' })).status, 404)
})

test('progress is saved for one person, keeps the best score and moves the next lesson on', async (t) => {
  const { db, get, answer } = await start(t)
  assert.deepEqual((await get('/')).next, { lessonId: 'financial-health', title: 'Are you financially healthy?', minutes: 13, started: false })

  assert.equal((await (await answer('financial-health/questions/sort-2', [0, 0, 1, 0])).json() as any).score, 75)
  assert.deepEqual((await get('/lessons/financial-health')).answered.map(({ id, right }: any) => ({ id, right })), [{ id: 'sort-2', right: false }])
  assert.equal((await get('/')).next.started, true)
  for (const [q, a] of [['q4', 1], ['q5', 2], ['q6', 1], ['q7', 0]] as const) await answer(`financial-health/questions/${q}`, [a])

  const lessonsOf = async (id?: string) => (await get('/', id)).levels[0].modules[0].lessons.map((l: any) => l.done)
  assert.deepEqual(await lessonsOf(), [true, false, false, false, false], 'done, though not all right')
  assert.equal((await get('/')).next.lessonId, 'four-buckets')
  assert.deepEqual(await lessonsOf(ravi), [false, false, false, false, false], 'nobody else sees it')

  await answer('financial-health/questions/q4', [0]) // a worse try, after a right one
  const q4 = (await get('/lessons/financial-health')).answered.find((a: any) => a.id === 'q4')
  assert.equal(q4.right, true, 'the best try counts')
  assert.deepEqual([q4.last.answers, q4.last.right, q4.last.score], [[0], [1], 0], 'they see what they picked the last time')
  await db.query("update pfg_progress.item_progress set answers = null where item_id = 'q5'")
  assert.equal((await get('/lessons/financial-health')).answered.find((a: any) => a.id === 'q5').last.answers, null, 'an answer from before answers were saved')

  await new Promise((r) => setTimeout(r, 5)) // the test database counts in milliseconds, and the latest answer decides what's next
  await db.query("insert into pfg_progress.item_progress (user_id, lesson_id, item_id, score) values ($1, 'cash-flow', 'q1', 0)", [asha]) // begun before lessons had a lock: it stays open, and is next
  assert.deepEqual([(await get('/')).next.lessonId, (await get('/')).next.started], ['cash-flow', true])

  const saved = async () => (await db.query<any>('select * from pfg_progress.item_progress')).rows.length
  const before = await saved()
  await answer('financial-health/questions/q4', [9])
  await answer('financial-health/questions/none', [0])
  assert.equal(await saved(), before, 'a wrong request saves nothing')
})

test('every lesson of an open module can be finished', async (t) => {
  const { get, answer } = await start(t)
  for (const l of (await get('/')).levels.flatMap((x: any) => x.modules).filter((m: any) => m.open).flatMap((m: any) => m.lessons))
    for (const q of (await get(`/lessons/${l.id}`)).questions) assert.equal((await answer(`${l.id}/questions/${q.id}`, (q.items ?? [q]).map(() => 0))).status, 200)
  assert.equal((await get('/')).next, null)
})

test('only the lessons marked open can be taken', async (t) => {
  const { get, learning, finish } = await start(t)
  await finish('financial-health', 'four-buckets')
  for (const l of first.slice(1)) delete l.open
  const course = await get('/')
  assert.deepEqual(course.levels[0].modules[0].lessons.map((l: any) => [l.soon, l.done]), [[false, true], ...Array(4).fill([true, false])])
  assert.equal(course.next, null)
  assert.equal((await learning.request('/lessons/four-buckets')).status, 404)
  assert.equal((await learning.request('/lessons/four-buckets/questions/q1', { method: 'POST', body: '{"answers":[0]}' })).status, 404)
  assert.equal((await get('/lessons/financial-health')).next, null)
  assert.equal((await get('/progress')).places[0].done, 1, 'a closed lesson doesn’t count until it opens again')
})

test('a lesson opens when the one before it is done', async (t) => {
  const { learning, get, answer, finish } = await start(t)
  const locks = async () => (await get('/')).levels[0].modules[0].lessons.map((l: any) => l.locked)
  assert.deepEqual(await locks(), [false, true, true, true, true])
  const reply = await learning.request('/lessons/net-worth')
  assert.deepEqual([reply.status, await reply.json()], [403, { error: 'locked', first: { id: 'financial-health', title: 'Are you financially healthy?' } }])
  assert.equal((await answer('net-worth/questions/q1', [1])).status, 403)

  await answer('financial-health/questions/q4', [1])
  assert.deepEqual(await locks(), [false, true, true, true, true], 'begun is not done')
  await finish('financial-health')
  assert.deepEqual(await locks(), [false, false, true, true, true], 'any score opens the next')
  assert.equal((await get('/lessons/net-worth')).first.id, 'four-buckets')
  assert.deepEqual((await get('/', ravi)).levels[0].modules[0].lessons.map((l: any) => l.locked), [false, true, true, true, true], 'only for the one who did it')
})

test('a lesson brings its story and tool, and one without sliders still opens', async (t) => {
  const { get, finish } = await start(t)
  await finish('financial-health', 'four-buckets')
  const worth = await get('/lessons/net-worth')
  const pile = (bar: number) => worth.play.inputs.reduce((n: number, x: any) => n + (x.bar === bar ? x.start : 0), 0)
  assert.deepEqual([pile(0), pile(1), worth.story.play.kind, worth.playgrounds], [420000, 510000, 'scale', []])
  const buckets = await get('/lessons/four-buckets')
  assert.deepEqual([buckets.play, buckets.story.play.kind, buckets.playgrounds], [null, 'sort', []])
})

test('My Progress counts lessons, right answers and days for one person', async (t) => {
  const { db, get, answer } = await start(t)
  const empty = await get('/progress')
  assert.deepEqual([empty.days, empty.places[0].modules[0].lessons[0].answered, empty.places.length], [0, 0, 6])

  await answer('financial-health/questions/sort-2', [0, 0, 1, 0]) // partly right doesn't count as right
  for (const [q, a] of [['q4', 1], ['q5', 2], ['q6', 1], ['q7', 0]] as const) await answer(`financial-health/questions/${q}`, [a])
  await db.query("insert into pfg_progress.item_progress (user_id, lesson_id, item_id, score) values ($1, 'net-worth', 'q1', 100)", [asha])
  await db.query("update pfg_progress.item_progress set done_at = '2026-12-28T19:00:00Z', updated_at = '2026-12-28T19:00:00Z' where item_id = 'q5'") // 00:30 on the 29th in India
  await db.query("update pfg_progress.item_progress set done_at = '2026-12-29T10:00:00Z', updated_at = '2026-12-29T10:00:00Z' where item_id <> 'q5'") // also the 29th

  const now = await get('/progress')
  const [first, , worth] = now.places[0].modules[0].lessons
  assert.deepEqual([first.done, first.questions, first.answered, first.right], [true, 5, 5, 2])
  assert.deepEqual([worth.done, worth.answered, worth.right], [false, 1, 1])
  assert.deepEqual([now.days, now.places[0].done, now.places[0].lessons, now.next.lessonId], [1, 1, 51, (await get('/')).next.lessonId])
  assert.equal((await get('/progress', ravi)).places[0].done, 0, 'nobody else sees it')
  for (const l of now.places[0].modules[0].lessons) assert.equal(!!l.learned, l.done, 'what they learned shows only once a lesson is done')
})

test('the news in lesson 1 can be answered, and its sums are right', async (t) => {
  const { get } = await start(t)
  const l = await get('/lessons/financial-health')
  const g = l.story.play
  assert.equal(g.kind, 'news')
  for (const n of g.cards) assert.ok(n.from.startsWith('Example') && n.bills.some((b: any) => b.turns === 'up') && n.bills.some((b: any) => b.turns === 'same'), n.headline)
  const more = g.cards[0].bills.filter((b: any) => b.turns === 'up').reduce((sum: number, b: any) => sum + +b.says.match(/₹(\d+)/)[1], 0)
  assert.equal(2000 - more, l.story.choices[0].changes[0].from) // what is left after the higher bills is what the doors start from

  // ₹30 lakh, 20 years left, 8% then 8.5%
  const loan = 3000000, rate = 0.085 / 12
  const emiAt = (r: number) => (loan * r) / (1 - (1 + r) ** -240)
  const old = emiAt(0.08 / 12)
  const months = (emi: number) => -Math.log(1 - (loan * rate) / emi) / Math.log(1 + rate)
  const lakh = (emi: number) => `₹${((emi * months(emi) - loan) / 100000).toFixed(1)} lakh`
  assert.equal(Math.round((emiAt(rate) - old) / 10) * 10, 940)
  assert.deepEqual(l.story.choices.map((c: any) => c.changes[2].to), [emiAt(rate), old + 500, old].map(lakh))
  assert.deepEqual([old + 500, old].map((e) => Math.round(months(e)) - 240), [11, 26])
  assert.deepEqual(l.story.choices.map((c: any) => c.changes[0].to), [760, 1200, 1700])
  assert.deepEqual([l.videos[0].sample, l.videos[0].picture], [false, 'the-300-rupees'])
})

test('visitors: only our own site can send an answer, and it must be yes or no', async () => {
  const send = (origin: string) => server.request('/api/v1/visitors/consent', { method: 'POST', headers: { origin }, body: '{}' })
  assert.equal((await send('https://evil.test')).status, 403)
  assert.equal((await send('http://localhost:3000')).status, 400)
})

test('a lesson counts as started and completed once', async (t) => {
  const { db } = await start(t)
  const counted: string[] = []
  const routes = learningRoutes(createProgress(db), (what, id) => void counted.push(`${what} ${id}`))
  const me = new Hono<any>().use(async (c, next) => { c.set('user', { id: asha }); await next() }).route('/', routes)
  const id = first[0].id, page: any = await (await me.request(`/lessons/${id}`)).json()
  const answerAll = async () => { for (const q of page.questions) await me.request(`/lessons/${id}/questions/${q.id}`, { method: 'POST', body: JSON.stringify({ answers: (q.items ?? [q]).map(() => 0) }) }) }
  await answerAll()
  await answerAll()
  await me.request(`/lessons/${id}`)
  assert.deepEqual(counted, [`started ${id}`, `completed ${id}`])
})

test('the tracking limit comes from the environment, and a typing mistake can’t stop the backend', (t) => {
  const name = 'VISITORS_REQUESTS_PER_MINUTE', before = process.env[name]
  t.after(() => { if (before === undefined) delete process.env[name]; else process.env[name] = before })
  t.mock.method(console, 'error', () => {})
  delete process.env[name]
  assert.equal(settings.visitors.requestsPerMinute, 300)
  for (const [typed, used] of [['50', 50], [' 50 ', 50], ['', 300], ['0', 300], ['-5', 300], ['fifty', 300], ['5.5', 300]] as const) {
    process.env[name] = typed
    assert.equal(settings.visitors.requestsPerMinute, used, typed)
  }
})
