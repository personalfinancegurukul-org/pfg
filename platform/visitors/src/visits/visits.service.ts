import { randomUUID } from 'node:crypto'
import type { Ips } from '../ip/ip.service.ts'
import type { Place, Query, Settings } from '../settings.ts'
import { readProperties, type FrontendEvent, type Profile, type VisitDetails } from './read-request.ts'

/** What the server knows about a request by itself. */
export type Seen = { tokenHash: string; ip: string | null; place: Partial<Place>; userId: string | null }
type Batch = { profile: Profile | null; visit: VisitDetails; events: FrontendEvent[] }

export function createVisits(settings: Settings, ips: Ips) {
  const { database, product, events: rules } = settings

  /** The same setup is saved once, however many visits use it. */
  async function saveProfile(db: Query, p: Profile) {
    await db.query(
      'insert into platform_visitors.device_profiles (profile_hash, device_type, os, browser, info) values ($1, $2, $3, $4, $5) on conflict (profile_hash) do nothing',
      [p.hash, p.type, p.os, p.browser, JSON.stringify(p.info)],
    )
    return (await db.query('select device_profile_id from platform_visitors.device_profiles where profile_hash = $1', [p.hash])).rows[0].device_profile_id as string
  }

  /** Goes on with the visit, or starts one: after 30 quiet minutes, or when another person logs in. Null if this browser never said yes. */
  async function openVisit(db: Query, seen: Seen, { profile, visit }: Omit<Batch, 'events'>) {
    // Changing this row also locks it, so two tabs at the same moment wait for each other and share one visit.
    const visitor = (await db.query('update platform_visitors.visitors set last_seen_at = now() where token_hash = $1 and product = $2 returning visitor_id', [seen.tokenHash, product])).rows[0]
    if (!visitor) return null
    const last = (await db.query(
      `select visit_id, user_id, device_profile_id, last_activity_at > now() - interval '30 minutes' as open
       from platform_visitors.visits where visitor_id = $1 order by last_activity_at desc, started_at desc limit 1`, [visitor.visitor_id])).rows[0]
    const profileId = profile ? await saveProfile(db, profile) : null

    const otherPerson = last?.user_id && seen.userId && last.user_id !== seen.userId
    if (last?.open && !otherPerson) {
      await db.query(
        `update platform_visitors.visits set last_activity_at = now(), user_id = coalesce(user_id, $2), device_profile_id = coalesce($3, device_profile_id) where visit_id = $1`,
        [last.visit_id, seen.userId, profileId])
      return { visitId: last.visit_id as string, isNew: false }
    }
    const { country = null, region = null, city = null } = seen.place
    const { rows } = await db.query(
      `insert into platform_visitors.visits (product, visitor_id, device_profile_id, user_id, entry_path, referrer_domain, utm_source, utm_medium, utm_campaign,
         country, region, city, place_source, ip, info)
       values ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15) returning visit_id`,
      [product, visitor.visitor_id, profileId ?? last?.device_profile_id ?? null, seen.userId, visit.path, visit.referrer, visit.source, visit.medium, visit.campaign,
        country, region, city, country || region || city ? 'hosting' : 'unidentified', settings.saveIp ? seen.ip : null, JSON.stringify(visit.info)])
    await db.query('update platform_visitors.visitors set first_touch = $2 where visitor_id = $1 and first_touch is null', [visitor.visitor_id, JSON.stringify({
      path: visit.path, referrer_domain: visit.referrer, utm_source: visit.source, utm_medium: visit.medium, utm_campaign: visit.campaign, ...visit.info.attribution,
    })])
    return { visitId: rows[0].visit_id as string, isNew: true }
  }

  /** Asks the place service for what the hosting didn't know. Runs after the reply, so nobody waits for it. If it fails, the visit stays and place_source says so. */
  async function findPlace(visitId: string, ip: string) {
    let place: Place | null | undefined
    try { place = await settings.lookUpPlace?.(ip) } catch (error) {
      console.error('The place of a visit wasn’t found:', error instanceof Error ? error.message : 'unknown')
      await database.query(`update platform_visitors.visits set place_source = 'error' where visit_id = $1`, [visitId])
    }
    if (place) await database.query(
      `update platform_visitors.visits set country = $2, region = $3, city = $4, place_source = 'lookup' where visit_id = $1`, [visitId, place.country, place.region, place.city])
  }

  function placeLater(opened: { visitId: string; isNew: boolean } | null, { ip, place }: Seen) {
    if (!opened?.isNew || !ip || !settings.lookUpPlace || (place.country && place.region && place.city)) return
    const work = findPlace(opened.visitId, ip).catch((error) => console.error('The place of a visit wasn’t saved:', error instanceof Error ? error.message : 'unknown'))
    settings.finishLater?.(work)
  }

  /** Saves what a browser sent. The unique dedupe_key skips anything that came before. False if this browser never said yes. */
  async function collect(seen: Seen, batch: Batch) {
    const opened = await database.transaction(async (db) => {
      const visit = await openVisit(db, seen, batch)
      if (visit) for (const e of batch.events) {
        const rule = rules[e.name], oncePerPage = rule.oncePerPage && e.page
        const key = ips.scramble(oncePerPage ? `${e.name}:${visit.visitId}:${e.page}` : e.id)
        // The browser's clock can be wrong: nothing from the future, and nothing older than a day.
        const { rows } = await db.query(
          `insert into platform_visitors.events (event_id, product, visit_id, page_id, name, source, occurred_at, path, dedupe_key, properties)
           values ($1, $2, $3, $4, $5, 'frontend', greatest(least(coalesce($6::timestamptz, now()), now()), now() - interval '1 day'), $7, $8, $9) on conflict do nothing returning event_id`,
          [e.id, product, visit.visitId, e.page, e.name, e.at, e.path, key, JSON.stringify(e.properties)])
        // Here before, such as a second page_leave after a refresh: keep one row, with the newest details.
        if (!rows.length && oncePerPage && rule.properties) await db.query(
          `update platform_visitors.events set properties = $3, occurred_at = least($4::timestamptz, now()) where product = $1 and dedupe_key = $2 and occurred_at < $4::timestamptz`,
          [product, key, JSON.stringify(e.properties), e.at])
      }
      return visit
    })
    placeLater(opened, seen)
    return opened !== null
  }

  /** Saves something the backend knows really happened, such as a finished sign-up. True if it is new, false if it was counted before. */
  async function record(event: { name: string; once?: string; properties?: Record<string, unknown> }, seen: Seen | null) {
    const rule = Object.hasOwn(rules, event.name) ? rules[event.name] : undefined
    if (rule?.from !== 'backend') throw new Error(`${event.name} isn't a backend event`)
    const none: Omit<Batch, 'events'> = { profile: null, visit: { path: null, referrer: null, source: null, medium: null, campaign: null, info: {} } }
    const { opened, isNew } = await database.transaction(async (db) => {
      const opened = seen && (await openVisit(db, seen, none))
      const id = randomUUID()
      const { rows } = await db.query(
        `insert into platform_visitors.events (event_id, product, visit_id, name, source, dedupe_key, properties) values ($1, $2, $3, $4, 'backend', $5, $6) on conflict do nothing returning event_id`,
        [id, product, opened?.visitId ?? null, event.name, ips.scramble(event.once ? `${event.name}:${event.once}` : id), JSON.stringify(readProperties(event.properties, rule))])
      return { opened, isNew: rows.length === 1 }
    })
    if (seen) placeLater(opened, seen)
    return isNew
  }

  /** The newest visits with their events, for a command or an admin page: check who may see them first. */
  async function newestVisits(most: number) {
    const { rows } = await database.query(
      `select v.visit_id, v.visitor_id, v.user_id, v.started_at, v.last_activity_at, v.entry_path, v.referrer_domain, v.utm_source, v.country, v.region, v.city, v.place_source, v.ip,
         d.device_type, d.os, d.browser from platform_visitors.visits v left join platform_visitors.device_profiles d using (device_profile_id)
       where v.product = $1 order by v.started_at desc limit $2`, [product, most])
    return Promise.all(rows.map(async (visit) => ({
      ...visit,
      events: (await database.query('select name, path, occurred_at, source, properties from platform_visitors.events where visit_id = $1 order by occurred_at', [visit.visit_id])).rows,
    })))
  }

  /** Call this when an account is deleted. Browsers used only by this person go too, with their visits before login. */
  async function forgetUser(userId: string) {
    await database.transaction(async (db) => {
      await db.query(
        `delete from platform_visitors.visitors v where product = $2
           and exists (select 1 from platform_visitors.visits x where x.visitor_id = v.visitor_id and x.user_id = $1)
           and not exists (select 1 from platform_visitors.visits x where x.visitor_id = v.visitor_id and x.user_id <> $1)`, [userId, product])
      await db.query('delete from platform_visitors.visits where user_id = $1 and product = $2', [userId, product])
    })
  }
  return { collect, record, forgetUser, newestVisits }
}
export type Visits = ReturnType<typeof createVisits>
