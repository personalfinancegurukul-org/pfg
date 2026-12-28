import { getConnInfo } from '@hono/node-server/conninfo'
import { createAuth } from '@platform/auth'
import { database } from '../../database/index.ts'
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
  permissionModules,
  // The direct connection. Behind a proxy that is the proxy's own address, so change this when hosting is chosen.
  clientIp: (c) => {
    try {
      return getConnInfo(c).remote.address
    } catch {
      return undefined // tests have no connection
    }
  },
})
