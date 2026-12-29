import { database } from '../../database/index.ts'
import { createProgress } from './progress.ts'

// What each person finished. It has no addresses of its own yet: the learning module saves and reads it.
// This is the module's front door: other code imports only this file.
export type { Item, Progress } from './progress.ts'
export const progress = createProgress(database)
