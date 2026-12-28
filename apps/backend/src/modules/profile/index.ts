import { Hono } from 'hono'

// What PFG knows about a learner: money style, 18+ and privacy agreement. Not built yet.
// This is the module's front door: other code imports only this file.
export const profile = new Hono()
