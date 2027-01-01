import type { Status } from '@pfg/contracts'
import { Hono } from 'hono'
import { auth } from './modules/auth/index.ts'
import { contact } from './modules/contact/index.ts'
import { experiments } from './modules/experiments/index.ts'
import { learning } from './modules/learning/index.ts'
import { profile } from './modules/profile/index.ts'
import { tracking } from './modules/tracking/index.ts'
import { visitors } from './modules/visitors/index.ts'

// Connects the modules, one line each. A new feature adds a line here and changes nothing else.
export const server = new Hono()
  .basePath('/api/v1') // installed apps can stay old for weeks, so a breaking change becomes v2
  .get('/status', (c) => c.json({ ok: true } satisfies Status))
  .use(auth.sameSite)
  .route('/auth', auth.routes)
  .route('/tracking', tracking) // visitors without an account
  .route('/visitors', visitors?.routes ?? new Hono()) // off without VISITORS_SECRET
  .route('/contact', contact)
  .use(auth.requireUser) // everything below needs login
  .route('/experiments', experiments)
  .route('/learn', learning)
  .route('/profile', profile)

export default server // Vercel looks for this
