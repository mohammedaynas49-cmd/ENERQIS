import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { routeApi } from './server/router'

/**
 * API intégrée en développement : le même routeur que la
 * production Vercel (server/router.ts) est monté en middleware.
 */
function enerqisApi(): Plugin {
  return {
    name: 'enerqis-api',
    configureServer(server) {
      server.middlewares.use('/api', (req, res, next) => {
        let body = ''
        req.on('data', (c) => (body += c))
        req.on('end', () => {
          void (async () => {
            let parsed: Record<string, unknown> = {}
            try {
              parsed = body ? (JSON.parse(body) as Record<string, unknown>) : {}
            } catch {
              parsed = {}
            }
            const url = (req.url || '/').split('?')[0]
            const header = req.headers['x-admin-password']
            try {
              const result = await routeApi(
                req.method || 'GET',
                url,
                parsed,
                typeof header === 'string' ? header : undefined,
              )
              res.statusCode = result.status
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
              res.end(JSON.stringify(result.json))
            } catch (e) {
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json; charset=utf-8')
              res.end(JSON.stringify({ error: 'Erreur serveur.', detail: String(e) }))
            }
          })()
        })
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), enerqisApi()],
  build: {
    rollupOptions: {
      output: {
        // Découpage vendor : chargement progressif optimisé
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-charts': ['recharts'],
          'vendor-motion': ['framer-motion'],
          'vendor-icons': ['lucide-react'],
        },
      },
    },
  },
  server: {
    host: true,
    port: 5173,
    strictPort: false,
    // Prévisualisation Arena : accepter l'hôte proxy du sandbox
    allowedHosts: true,
  },
})
