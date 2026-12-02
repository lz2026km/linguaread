import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import sourceIdentifierPlugin from 'vite-plugin-source-identifier'

export default defineConfig(({ mode }) => {
  const isProd = mode === 'production' || process.env.BUILD_MODE === 'prod'
  return {
    base: process.env.VITE_BASE || '/',
    server: { host: '0.0.0.0', port: 5169 },
    plugins: [react(), sourceIdentifierPlugin({ enabled: !isProd, attributePrefix: 'data-matrix', includeProps: true })],
    resolve: { alias: { "@": path.resolve(__dirname, "./src") } },
    preview: {
      host: '0.0.0.0',
      port: 5169,
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
      },
    },
  }
})