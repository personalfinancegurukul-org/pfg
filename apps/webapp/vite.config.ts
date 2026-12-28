import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/learn/', // the web app lives at /learn, under the website's address
  server: { port: 3001, strictPort: true, proxy: { '/api': 'http://localhost:3002' } },
  resolve: { tsconfigPaths: true },
  plugins: [
    tanstackStart({ router: { basepath: '/learn' }, prerender: { enabled: true, crawlLinks: false, failOnError: true } }),
    react(),
  ],
})
