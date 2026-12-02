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
    build: {
      rollupOptions: {
        output: {
          // Split the generated data corpus and search engine so the initial
          // shell does not have to parse all content in one chunk.
          manualChunks(id) {
            const file = id.replace(/\\/g, '/');
            // NOTE: do not split node_modules here — doing so creates a cyclic
            // chunk order that leaves React undefined at module evaluation time.
            // Vite's default vendor splitting is used instead.

            if (file.includes('/src/data/courses')) return 'data-courses';
            if (file.includes('/src/data/articles')) return 'data-articles';
            if (file.includes('/src/data/exams')) return 'data-exams';
            if (file.includes('/src/data/reading')) return 'data-reading';
            if (file.includes('/src/data/listening')) return 'data-listening';
            if (file.includes('/src/data/grammar')) return 'data-grammar';
            if (file.includes('/src/data/vocabulary')) return 'data-vocabulary';
            if (file.includes('/src/services/search')) return 'search';
            return undefined;
          },
        },
      },
    },
  }
})