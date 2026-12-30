import { getConnInfo } from '@hono/node-server/conninfo'
import { createAuth } from '@platform/auth'
import { database } from '../../database/index.ts'
import { finishLater, placeOf, visitorIp } from '../../hosting.ts'
import { settings } from '../../settings.ts'
import { sendEmail } from './email.ts'

/** The parts of PFG a permission can belong to. Add a new one here, and nowhere else. */
export const permissionModules = ['USER', 'LESSON', 'REPORT'] as const

// PFG's settings for login. Login itself is in platform/auth.
export const auth = createAuth({
  product: 'pfg',
  origin: settings.origin,
  secret: settings.authSecret,
  database,
  sendEmail,
  finishLater,
  placeOf,
  permissionModules,
  clientIp: (c) => {
    const ip = visitorIp(c)
    if (ip) return ip
    try {
      return getConnInfo(c).remote.address
    } catch {
      return undefined // no direct connection: a test
    }
  },
})
