import { routeApi } from '../server/router'

/**
 * Fonction Vercel unique — attrape toutes les routes /api/*.
 * Même logique que le middleware de développement (vite.config.ts).
 */
export default async function handler(
  req: {
    method?: string
    query?: { slug?: string | string[] }
    body?: unknown
    headers: Record<string, string | string[] | undefined>
  },
  res: {
    statusCode: number
    setHeader: (k: string, v: string) => void
    end: (b: string) => void
  },
) {
  const raw = req.query?.slug
  const parts = Array.isArray(raw) ? raw : raw ? [raw] : []
  const url = '/' + parts.filter(Boolean).join('/')
  const method = req.method || 'GET'
  const body =
    req.body && typeof req.body === 'object' && !Array.isArray(req.body)
      ? (req.body as Record<string, unknown>)
      : {}
  const header = req.headers['x-admin-password']
  try {
    const result = await routeApi(method, url, body, typeof header === 'string' ? header : undefined)
    res.statusCode = result.status
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(JSON.stringify(result.json))
  } catch (e) {
    res.statusCode = 500
    res.setHeader('Content-Type', 'application/json; charset=utf-8')
    res.end(JSON.stringify({ error: 'Erreur serveur.', detail: String(e) }))
  }
}

export const config = {
  api: { bodyParser: { sizeLimit: '8mb' } },
}
