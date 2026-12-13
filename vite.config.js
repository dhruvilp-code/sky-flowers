import fs from 'node:fs'
import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Lists whatever images are in /public/photos so the gallery picks them up
// without a manifest. Drop files in, restart dev / rebuild, done.
function photosFolder() {
  const id = 'virtual:photos'
  const resolved = '\0' + id
  const dir = path.resolve('public/photos')
  const list = () =>
    fs.existsSync(dir)
      ? fs
          .readdirSync(dir)
          .filter((f) => /\.(jpe?g|png|webp|avif)$/i.test(f))
          .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      : []
  return {
    name: 'photos-folder',
    resolveId: (i) => (i === id ? resolved : undefined),
    load: (i) => (i === resolved ? `export default ${JSON.stringify(list())}` : undefined),
    configureServer(server) {
      const reload = (file) => {
        if (!file.startsWith(dir)) return
        const mod = server.moduleGraph.getModuleById(resolved)
        if (mod) server.moduleGraph.invalidateModule(mod)
        server.ws.send({ type: 'full-reload' })
      }
      server.watcher.add(dir)
      server.watcher.on('add', reload)
      server.watcher.on('unlink', reload)
    },
  }
}

export default defineConfig({
  // GitHub Pages serves the site from /sky-flowers/. Set BASE=/ for a custom domain or Vercel.
  base: process.env.BASE ?? '/sky-flowers/',
  plugins: [react(), tailwindcss(), photosFolder()],
  // Preact's React-compatible core: same code, roughly 50 KB less JavaScript for phones.
  resolve: {
    alias: {
      react: 'preact/compat',
      'react-dom/client': 'preact/compat/client',
      'react-dom': 'preact/compat',
      'react/jsx-runtime': 'preact/jsx-runtime',
      'react/jsx-dev-runtime': 'preact/jsx-dev-runtime',
    },
  },
})
