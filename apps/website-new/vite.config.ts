import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // While developing, one address opens all three apps, as it will when live.
  server: {
    port: 3000,
    strictPort: true,
    proxy: { '/learn': { target: 'http://localhost:3001', ws: true }, '/api': 'http://localhost:3002' },
  },
  resolve: { tsconfigPaths: true },
  plugins: [
    // Every page is prepared at build time. Links into the web app aren't followed: it is a separate app.
    tanstackStart({ prerender: { enabled: true, crawlLinks: false, failOnError: true } }),
    react(),
  ],
})
