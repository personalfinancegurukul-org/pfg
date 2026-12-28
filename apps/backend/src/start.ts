import { serve } from '@hono/node-server'
import { server } from './server.ts'

const port = Number(process.env.PORT ?? 3002)
serve({ fetch: server.fetch, port }, () => console.log(`Backend: http://localhost:${port}/api/v1/status`))
