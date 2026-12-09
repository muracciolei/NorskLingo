import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

// En desarrollo se entra por app.html; el index.html de la raíz es el build
// publicado y lo genera scripts/finalize-build.mjs al compilar.
function devEntry(): Plugin {
  return {
    name: 'norsklingo-dev-entry',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const request = req as { url?: string }
        const [path, query] = (request.url ?? '').split('?')
        if (path === '/' || path === '/index.html') {
          request.url = `/app.html${query ? `?${query}` : ''}`
        }
        next()
      })
    },
  }
}

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/NorskLingo/' : '/',
  plugins: [react(), devEntry()],
  build: {
    rollupOptions: { input: 'app.html' },
  },
}))
