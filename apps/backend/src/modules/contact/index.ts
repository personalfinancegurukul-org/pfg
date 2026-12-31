import { database } from '../../database/index.ts'
import { sendMail } from '../../mailer.ts'
import { messageRoutes } from './messages.ts'

// Passes a visitor's message to our mailbox. This is the module's front door: other code imports only this file.
export const contact = messageRoutes(database, sendMail)
