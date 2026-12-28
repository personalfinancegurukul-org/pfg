import { Hono } from 'hono'

// Features for some users, and A/B tests. Not built yet.
// This is the module's front door: other code imports only this file.
export const experiments = new Hono()
