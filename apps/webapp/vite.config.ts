import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/learn/', // the web app lives at /learn, under the website's address
  // While developing, one address opens all three apps, as it will when live: this one passes on everything that isn't /learn.
  server: { port: 3000, strictPort: true, proxy: { '/api': 'http://localhost:3002', '^/(?!learn(/|$|\\?)|api/)': { target: 'http://localhost:3001', ws: true } } },
  resolve: { tsconfigPaths: true },
  plugins: [
    // maskPath must differ from '/', or the fallback page replaces the home page.
    // Pages are prepared at build time. _shell.html opens the rest, such as a lesson: vercel.json sends them there.
    tanstackStart({ router: { basepath: '/learn' }, prerender: { enabled: true, crawlLinks: false, failOnError: true }, spa: { enabled: true, maskPath: '/?shell', prerender: { outputPath: '/_shell' } } }),
    react(),
  ],
})
