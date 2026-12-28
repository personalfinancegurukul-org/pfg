// Makes the first admin, who can then give roles to others: npm run make-admin -- name@example.com
import { pool } from '../../database/index.ts'
import { auth } from './index.ts'

const email = process.argv[2]
if (!email) {
  console.error('Add the email: npm run make-admin -- name@example.com')
  process.exitCode = 1
} else if (await auth.makeSuperAdmin(email)) console.log(`${email} is now a Super Administrator`)
else {
  console.error('No active account has checked that email. Sign up first.')
  process.exitCode = 1
}
await pool.end()
