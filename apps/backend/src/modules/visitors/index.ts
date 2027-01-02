import { createIpgeolocation, createVisitors } from '@platform/visitors'
import type { Context } from 'hono'
import { database } from '../../database/index.ts'
import { cityOf, finishLater, placeOf, visitorIp } from '../../hosting.ts'
import { live, settings } from '../../settings.ts'
import { auth } from '../auth/index.ts'

/** Who is logged in, if anyone. The guard's refusal is ignored: here a visitor without a login is fine. */
async function userIdOf(c: Context) {
  let id: string | undefined
  await auth.requireUser(c as never, async () => { id = (c as Context<any>).get('user').id })
  return id
}

const { secret, ipgeoKey, testIp, requestsPerMinute } = settings.visitors

// PFG's settings for counting visitors. The counting itself is in platform/visitors.
// Undefined without VISITORS_SECRET: taking it away in Vercel, and deploying again, switches it all off.
export const visitors = secret
  ? createVisitors({
      product: 'pfg',
      origin: settings.origin,
      secret,
      database,
      saveIp: true, // the real IP, as it is (the user, 2 January 2027). The privacy page must say so
      consent: 'assumed', // no question (the user, 2 January 2027). A lawyer should still confirm
      // Never a money amount, typed words, a score or an answer.
      events: {
        page_view: { from: 'frontend', oncePerPage: true },
        page_leave: { from: 'frontend', properties: ['active_seconds', 'scroll_percent'], oncePerPage: true },
        link_opened: { from: 'frontend', properties: ['ref'] }, // a link we sent, such as on WhatsApp: ?ref=Zast67s. A random code, never a phone number
        signup_clicked: { from: 'frontend', oncePerPage: true },
        signup_completed: { from: 'backend' },
        login_succeeded: { from: 'backend' },
        logged_out: { from: 'backend' },
        lesson_started: { from: 'backend', properties: ['lesson_id'] },
        lesson_completed: { from: 'backend', properties: ['lesson_id'] },
      },
      clientIp: (c) => visitorIp(c) ?? (live ? undefined : testIp),
      placeOf: (c) => ({ ...placeOf(c), city: cityOf(c) }),
      lookUpPlace: ipgeoKey ? createIpgeolocation({ apiKey: ipgeoKey }) : undefined,
      requestsPerMinute,
      userIdOf,
      finishLater,
    })
  : undefined

type Happened = { name: string; once?: string; userId: string; properties?: Record<string, string> }

/** Counts something that worked, after the reply. If this fails, the person never notices. */
function count(event: Happened, c: Context) {
  if (visitors) finishLater(visitors.record(event, c).catch((error) => console.error(`${event.name} wasn’t counted:`, error instanceof Error ? error.message : 'unknown')))
}

// A sign-up counts once for each person. Every login and logout counts.
auth.onAccount(({ what, userId }, c) => {
  if (what === 'signed-up') count({ name: 'signup_completed', once: userId, userId }, c)
  else count({ name: what === 'logged-in' ? 'login_succeeded' : 'logged_out', userId }, c)
})

/** A lesson was opened or finished for the first time. It counts once for each person, however often they come back. */
export const countLesson = (what: 'started' | 'completed', lessonId: string, c: Context<any>) => {
  const userId = c.get('user').id as string
  count({ name: `lesson_${what}`, once: `${userId}:${lessonId}`, userId, properties: { lesson_id: lessonId } }, c)
}
