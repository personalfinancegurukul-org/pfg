import { Hono } from 'hono'

// Visits and actions from a fixed list, never money amounts. The privacy page and consent come first. Not built yet.
// This is the module's front door: other code imports only this file.
export const tracking = new Hono()
