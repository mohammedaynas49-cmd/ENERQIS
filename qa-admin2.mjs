import { createRequire } from 'node:module'
import fs from 'node:fs'
import path from 'node:path'

const require = createRequire('/opt/playwright/node_modules/')
const { chromium } = require('playwright')

const BASE = 'http://localhost:5173'
const PNG_1PX =
  'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg=='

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

const api = async (method, url, body, headers = {}) => {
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

// Nettoyage initial : pages + uploads éventuels d'un passage précédent
for (const k of ['expertises', 'services', 'formations', 'references']) {
  await api('DELETE', `/api/pages/${k}`)
}

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.on('dialog', (d) => void d.accept())

/* ============ 1. API : téléversement d'images ============ */
{
  const r = await api('POST', '/api/upload', {
    name: 'Photo Test QA.png',
    type: 'image/png',
    data: PNG_1PX,
  })
  check('upload API : image acceptée', r.status === 200 && r.json?.ok && String(r.json.url).startsWith('/uploads/'), `HTTP ${r.status} → ${r.json?.url}`)
  const url = String(r.json?.url || '')
  if (url) {
    const img = await fetch(BASE + url)
    check('upload API : image servie en dev', img.status === 200 && img.headers.get('content-type')?.includes('image'), `HTTP ${img.status}`)
    globalThis.__uploaded = url
  } else {
    check('upload API : image servie en dev', false, 'pas d’URL')
  }
  const bad = await api('POST', '/api/upload', { name: 'x.txt', type: 'text/plain', data: 'aGk=' })
  check('upload API : type non-image refusé (400)', bad.status === 400, `HTTP ${bad.status}`)
}

/* ============ 2. API : pages (contenu éditable) ============ */
{
  const g0 = await api('GET', '/api/pages')
  check('pages API : état initial propre', g0.status === 200 && Object.keys(g0.json?.pages ?? {}).length === 0, JSON.stringify(g0.json?.pages))

  const r = await api('PUT', '/api/pages/services', {
    value: [
      {
        slug: 'qa-test-service',
        title: 'Service QA modifié',
        description: 'Description de test.',
        livrables: ['Livrable A'],
        icon: 'compass',
      },
    ],
  })
  check('pages API : enregistrement d’une section', r.status === 200 && r.json?.ok, `HTTP ${r.status}`)
  const g1 = await api('GET', '/api/pages')
  check(
    'pages API : relecture du contenu enregistré',
    g1.json?.pages?.services?.[0]?.title === 'Service QA modifié',
    g1.json?.pages?.services?.[0]?.title,
  )

  // Le site affiche le contenu modifié
  await page.goto(BASE + '/services', { waitUntil: 'networkidle' })
  const visible = await page.getByText('Service QA modifié').first().isVisible().catch(() => false)
  check('site /services : contenu admin affiché', visible)

  const d = await api('DELETE', '/api/pages/services')
  const g2 = await api('GET', '/api/pages')
  check(
    'pages API : réinitialisation (retour au contenu d’origine)',
    d.status === 200 && !g2.json?.pages?.services,
    JSON.stringify(g2.json?.pages),
  )
  await page.reload({ waitUntil: 'networkidle' })
  const restored = await page.getByText('Conseil & études techniques').first().isVisible().catch(() => false)
  check('site /services : contenu d’origine restauré', restored)
}

/* ============ 3. Interface : onglet Pages ============ */
{
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' })
  // Connexion (mot de passe de démo)
  if (await page.locator('input[type="password"]').isVisible().catch(() => false)) {
    await page.locator('input[type="password"]').fill('enerqis2026')
    await page.getByRole('button', { name: 'Se connecter' }).click()
    await page.waitForTimeout(400)
  }
  const tabPages = page.getByRole('button', { name: /Pages/ }).first()
  check('admin : onglet Pages présent', await tabPages.isVisible())
  await tabPages.click()
  await page.waitForTimeout(300)

  const subtabs = await page.locator('button[aria-pressed]').evaluateAll((bs) =>
    bs.map((b) => (b.textContent || '').trim().replace(/\s+/g, ' ')),
  )
  const hasAll = ['Expertises', 'Services', 'Formations', 'Références'].every((l) =>
    subtabs.some((t) => t.includes(l)),
  )
  check('admin Pages :4 sections éditables', hasAll, subtabs.join(' | '))

  // Section Services :7 éléments en liste
  await page.getByRole('button', { name: /Services/ }).first().click()
  await page.waitForTimeout(200)
  const count = await page.locator('article h3').count()
  check('admin Pages :7 services listés', count === 7, `trouvé ${count}`)

  // Édition du premier service
  await page.getByRole('button', { name: 'Modifier Conseil & études techniques' }).click()
  await page.waitForTimeout(200)
  await page.locator('#s-title').fill('Conseil & études techniques [QA]')
  await page.locator('form button[type="submit"]').getByText('Enregistrer').click()
  await page.waitForTimeout(500)
  const notified = await page
    .locator('[role="status"]')
    .filter({ hasText: 'Modifications enregistrées' })
    .first()
    .isVisible()
    .catch(() => false)
  check('admin Pages : enregistrement confirmé', notified)

  await page.goto(BASE + '/services', { waitUntil: 'networkidle' })
  const shown = await page.getByText('Conseil & études techniques [QA]').first().isVisible().catch(() => false)
  check('site /services : édition admin répercutée', shown)

  // Réinitialisation via l'interface
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /Pages/ }).first().click()
  await page.waitForTimeout(200)
  await page.getByRole('button', { name: /Services/ }).first().click()
  await page.waitForTimeout(200)
  await page.getByRole('button', { name: 'Réinitialiser' }).click()
  await page.waitForTimeout(500)
  await page.goto(BASE + '/services', { waitUntil: 'networkidle' })
  const back = await page.getByText('Conseil & études techniques').first().isVisible().catch(() => false)
  check('site /services : bouton Réinitialiser OK', back)
}

/* ============ 4. Interface : téléversement dans l'article ============ */
{
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: /Articles/ }).first().click()
  await page.waitForTimeout(200)
  await page.getByRole('button', { name: /Nouvel article/ }).click()
  await page.waitForTimeout(200)
  await page.locator('#a-title').fill('Article QA téléversement')
  await page.locator('#a-image-file').setInputFiles({
    name: 'photo-qa-upload.png',
    mimeType: 'image/png',
    buffer: Buffer.from(PNG_1PX, 'base64'),
  })
  // Attendre que l'URL soit renseignée par le téléverseur
  let uploaded = ''
  for (let i = 0; i < 40; i++) {
    uploaded = await page.locator('#a-image-url').inputValue()
    if (uploaded.startsWith('/uploads/')) break
    await page.waitForTimeout(150)
  }
  check('admin : téléversement d’image dans un article', uploaded.startsWith('/uploads/'), uploaded)
  const preview = await page.locator('img[src^="/uploads/"]').first().isVisible().catch(() => false)
  check('admin : aperçu de l’image téléversée', preview)

  // Formulaire non sauvegardé → on referme (pas d'article de test créé)
  await page.getByRole('button', { name: 'Annuler' }).click()
}

await browser.close()

/* ============ Nettoyage ============ */
const uploadsDir = path.join(process.cwd(), 'public', 'uploads')
try {
  for (const f of fs.readdirSync(uploadsDir)) {
    if (f.endsWith('.png') && f.includes('-photo-qa-upload')) fs.unlinkSync(path.join(uploadsDir, f))
    if (f.includes('-Photo-Test-QA') || f.includes('-photo-test-qa')) fs.unlinkSync(path.join(uploadsDir, f))
  }
} catch {
  /* ignore */
}
for (const k of ['expertises', 'services', 'formations', 'references']) {
  await api('DELETE', `/api/pages/${k}`)
}

console.log(`\n=== RÉSUMÉ : ${pass}/${pass + fail} tests OK ===`)
if (fail > 0) process.exitCode = 1
