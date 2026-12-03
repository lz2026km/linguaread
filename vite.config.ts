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
            //
            // Do not hand `src/services/search` to a manual chunk either:
            // `search/snippet.ts` imports React and `search/index.ts` imports
            // shared app modules, so Rollup hoists those shared modules *into*
            // the search chunk. The entry then imports it and transitively
            // preloads the whole corpus. Letting Rollup place the search code
            // in the lazy page chunks keeps it out of the initial graph.

            // IMPORTANT: do not hand content data to manual chunks either.
            // `src/data/exams.ts` and `src/data/exams/*` (and the mega-* banks)
            // form runtime-cyclic imports; splitting them across manual chunks
            // causes "Cannot access X before initialization" (TDZ) at startup.
            // Rollup already code-splits lazy routes, so the initial graph stays
            // small while shared data is hoisted into the lazy page chunks.
            //
            // The search engine likewise keeps its natural lazy placement.
            void file;
            return undefined;
          },
        },
      },
    },
  }
})