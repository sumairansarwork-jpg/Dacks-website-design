import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// BASE_PATH is set by the GitHub Pages workflow (e.g. /Dacks-website-design/).
// Locally, and on hosts that serve from the domain root, it stays '/'.
const base = process.env.BASE_PATH || '/'

// Static hosts like GitHub Pages have no SPA routing. Their 404.html remembers the
// requested path and loads the app shell, which restores it (see main.tsx).
function spaFallback(): Plugin {
  let outDir = 'dist'
  return {
    name: 'spa-404-fallback',
    configResolved(c) { outDir = resolve(c.root, c.build.outDir) },
    closeBundle() {
      writeFileSync(
        resolve(outDir, '404.html'),
        `<!doctype html><html lang="en-AU"><head><meta charset="UTF-8"><title>Dacks On Dacks Off</title>
<script>sessionStorage.setItem('spa-redirect', location.pathname + location.search + location.hash);location.replace(${JSON.stringify(base)});</script>
</head><body></body></html>`,
      )
    },
  }
}

export default defineConfig({
  base,
  plugins: [react(), spaFallback()],
})
