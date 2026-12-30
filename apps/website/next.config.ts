import type { NextConfig } from 'next'

// Every page is ready-made, so the build writes plain files to out/ that any host can serve.
// allowedDevOrigins lets a phone on the same Wi-Fi use the site while developing (npm run dev only).
const config: NextConfig = { output: 'export', experimental: { globalNotFound: true }, allowedDevOrigins: ['192.168.*.*'] }

export default config
