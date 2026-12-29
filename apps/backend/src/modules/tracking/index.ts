import { database } from '../../database/index.ts'
import { visitRoutes } from './visits.ts'

// Counts visits, without knowing who came. Never money amounts. Following a person needs the privacy page and a yes first.
// This is the module's front door: other code imports only this file.
export const tracking = visitRoutes(database)
