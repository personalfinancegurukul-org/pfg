import { progress } from '../progress/index.ts'
import { countLesson } from '../visitors/index.ts'
import { learningRoutes } from './routes.ts'

// Gives the app the course from packages/content, with what the person has done from the progress module.
// This is the module's front door: other code imports only this file.
export const learning = learningRoutes(progress, countLesson)
