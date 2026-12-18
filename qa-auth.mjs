import { createRequire } from 'node:module'
import { spawn } from 'node:child_process'

/**
 * Vérifie la protection de l'API lorsque ADMIN_PASSWORD est défini
 * (comportement attendu en production Vercel).
 * Lance un second serveur de dev sur le port 5199 avec la variable.
 */

const require = createRequire('/opt/playwright/node_modules/')
void require // pas de navigateur nécessaire : test HTTP pur

const PORT = 5199
const BASE = `http://localhost:${PORT}`
const SECRET = 'secret_qa_2026'

let pass = 0
let fail = 0
const check = (name, ok, info = '') => {
  if (ok) {
    pass++
    console.log(`PASS — ${name}${info ? ' | ' + info : ''}`)
  } else {
    fail++
    console.log(`FAIL — ${name}${info ? ' | ' + info : ''}`)
  }
}

async function req(method, url, body, headers = {}) {
  const res = await fetch(BASE + url, {
    method,
    headers: { 'Content-Type': 'application/json', ...headers },
    body: body ? JSON.stringify(body) : undefined,
  })
  let json = null
  try {
    json = await res.json()
  } catch {
    /* ignore */
  }
  return { status: res.status, json }
}

const server = spawn('npx', ['vite', '--port', String(PORT), '--strictPort'], {
  cwd: process.cwd(),
  env: { ...process.env, ADMIN_PASSWORD: SECRET },
  stdio: ['ignore', 'pipe', 'pipe'],
  detached: true,
})

let log = ''
server.stdout.on('data', (c) => (log += c))
server.stderr.on('data', (c) => (log += c))

async function waitForServer(timeoutMs = 60000) {
  const start = Date.now()
  while (Date.now() - start < timeoutMs) {
    try {
      const r = await fetch(BASE + '/api/texts')
      if (r.ok) return true
    } catch {
      /* pas encore prêt */
    }
    await new Promise((r) => setTimeout(r, 500))
  }
  return false
}

try {
  const ready = await waitForServer()
  if (!ready) {
    console.log('FAIL — serveur de test non démarré')
    console.log(log.slice(-2000))
    process.exitCode = 1
  } else {
    const H = { 'x-admin-password': SECRET }
    const BAD = { 'x-admin-password': 'mauvais' }

    // GET publics : ouverts
    let r = await req('GET', '/api/texts')
    check('GET /api/texts public sans mot de passe', r.status === 200, `HTTP ${r.status}`)
    r = await req('GET', '/api/articles')
    check('GET /api/articles public sans mot de passe', r.status === 200, `HTTP ${r.status}`)
    r = await req('GET', '/api/pages')
    check('GET /api/pages public sans mot de passe', r.status === 200, `HTTP ${r.status}`)

    // Messages : GET protégé, POST public
    r = await req('GET', '/api/messages')
    check('GET /api/messages refusé sans mot de passe (401)', r.status === 401, `HTTP ${r.status}`)
    r = await req('GET', '/api/messages', undefined, H)
    check('GET /api/messages accepté avec le bon mot de passe', r.status === 200, `HTTP ${r.status}`)
    r = await req('POST', '/api/messages', {
      type: 'contact',
      email: 'qa@example.com',
      message: 'Message de test QA.',
    })
    check('POST /api/messages public (formulaire)', r.status === 200, `HTTP ${r.status}`)

    // Écritures protégées
    r = await req('PUT', '/api/texts', { 'qa.key': 'valeur' })
    check('PUT /api/texts refusé sans mot de passe (401)', r.status === 401, `HTTP ${r.status}`)
    r = await req('PUT', '/api/texts', { 'qa.key': 'valeur' }, BAD)
    check('PUT /api/texts refusé avec mauvais mot de passe (401)', r.status === 401, `HTTP ${r.status}`)
    r = await req('PUT', '/api/texts', { 'qa.key': 'valeur' }, H)
    check('PUT /api/texts accepté avec le bon mot de passe', r.status === 200, `HTTP ${r.status}`)

    r = await req('POST', '/api/upload', { name: 'x.png', type: 'image/png', data: 'aGk=' })
    check('POST /api/upload refusé sans mot de passe (401)', r.status === 401, `HTTP ${r.status}`)
    r = await req('PUT', '/api/pages/services', { value: [] })
    check('PUT /api/pages refusé sans mot de passe (401)', r.status === 401, `HTTP ${r.status}`)
    r = await req('POST', '/api/articles', { title: 'x', slug: 'x' })
    check('POST /api/articles refusé sans mot de passe (401)', r.status === 401, `HTTP ${r.status}`)

    // Nettoyage avec le bon mot de passe
    await req('DELETE', '/api/texts', undefined, H)
    await fetch(BASE + '/api/messages', { method: 'DELETE', headers: H }).catch(() => {})
    const msgs = await req('GET', '/api/messages', undefined, H)
    const qaMsg = (msgs.json?.messages ?? []).find((m) => m.message === 'Message de test QA.')
    if (qaMsg) await req('DELETE', `/api/messages/${qaMsg.id}`, undefined, H)

    console.log(`\n=== RÉSUMÉ : ${pass}/${pass + fail} tests OK ===`)
    if (fail > 0) process.exitCode = 1
  }
} finally {
  try {
    process.kill(-server.pid, 'SIGTERM')
  } catch {
    server.kill('SIGTERM')
  }
}
