import type { Context } from 'hono'
import { createConfig } from './config/config.service.ts'
import { createIps } from './ip/ip.service.ts'
import { checkSettings, type Settings } from './settings.ts'
import { seenIn, visitRoutes } from './visits/visits.routes.ts'
import { createVisits } from './visits/visits.service.ts'

// Visitors, visits, events and consent, for any product. The rules are in ../README.md.
// This is the front door: products import only this file. It must never import a product's code, or another platform's.

export type { Config } from './config/config.service.ts'
export { createIpgeolocation } from './place/ipgeolocation.ts'
export type { Database, EventRule, Place, Query, Settings } from './settings.ts'

export function createVisitors(settings: Settings) {
  checkSettings(settings)
  const ips = createIps(settings)
  const configs = createConfig(settings)
  const visits = createVisits(settings, ips)

  return {
    routes: visitRoutes(settings, configs, visits),
    /** Saves something the backend knows really happened. Pass the request to join it to the visit, and userId during a login, when the request doesn't have the cookie yet. `once` makes it count one time, such as `${userId}:${courseId}`. */
    async record(event: { name: string; once?: string; properties?: Record<string, unknown>; userId?: string }, c?: Context) {
      if (!(await configs.current()).settings.tracking_enabled) return false
      return visits.record(event, c ? await seenIn(c, settings, event.userId) : null)
    },
    forgetUser: visits.forgetUser,
    newestVisits: visits.newestVisits,
    readIp: ips.readIp,
    convertIps: ips.convertIps,
    changeConfig: configs.changeConfig,
  }
}
