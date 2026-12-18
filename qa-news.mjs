/* QA — Carrousel central d'actualités (bascule manuelle) + édition des textes. */
import { createRequire } from 'node:module'
const require = createRequire('/opt/playwright/node_modules/')
const { chromium } = require('playwright')

const BASE = 'http://localhost:5173'
const results = []
const check = (name, ok, info = '') => {
  results.push({ name, ok })
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${name}${info ? ' | ' + info : ''}`)
}

const browser = await chromium.launch()
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await ctx.newPage()
page.on('dialog', (d) => d.accept())

const section = () => page.locator('[aria-label="Actualités à la une"]')
const region = () => page.locator('[aria-roledescription="carrousel"]')
const title = () => region().locator('h3').innerText()
const counter = () => region().locator('[aria-live="polite"]').innerText()

// ============ A. CARROUSEL CENTRAL — PRÉSENT ET GRAND ============
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
check('section actualités visible', await section().isVisible())
const box = await region().boundingBox()
check('carrousel très visible (≥440 px de haut)', box.height >= 440, `h=${Math.round(box.height)}px`)
check('carrousel large (≥900 px à1440)', box.width >= 900, `w=${Math.round(box.width)}px`)

// L'ancien bandeau auto a bien disparu / en-tête restauré
check('ancien bandeau auto retiré', (await page.locator('[aria-label="Bandeau d\'actualités"]').count()) === 0)
const pad = await page.locator('main').evaluate((el) => getComputedStyle(el).paddingTop)
check('en-tête restauré (80 px)', parseFloat(pad) === 80, `padding=${pad}`)

// Sélection admin =3 articles
const dots = region().locator('[role="tab"]')
const n = await dots.count()
check('3 actualités sélectionnées affichées', n === 3, `${n} pastilles`)
check('compteur au départ', (await counter()).replace(/\s/g, '') === '01/03', await counter())
const t0 = await title()
check('premier article = sélection admin', t0.length > 10, JSON.stringify(t0.slice(0, 50)))

// ============ B. BASCULE UNIQUEMENT MANUELLE ============
await region().getByRole('button', { name: 'Actualité suivante' }).click()
await page.waitForTimeout(600)
const t1 = await title()
check('flèche suivante → changement de slide', t1 !== t0, JSON.stringify(t1.slice(0, 40)))
check('compteur → 02 / 03', (await counter()).replace(/\s/g, '') === '02/03', await counter())

await region().getByRole('button', { name: 'Actualité précédente' }).click()
await page.waitForTimeout(600)
check('flèche précédente → retour', (await title()) === t0)

// Pastille3
await dots.nth(2).click()
await page.waitForTimeout(600)
check('clic sur pastille → slide3', (await counter()).replace(/\s/g, '') === '03/03', await counter())

// Clavier
await region().focus()
await page.keyboard.press('ArrowRight')
await page.waitForTimeout(500)
check('clavier ←/→ → wrap vers01', (await counter()).replace(/\s/g, '') === '01/03', await counter())

// Aucun autoplay : le contenu ne change pas tout seul
const before = await title()
await page.waitForTimeout(2800)
const after = await title()
check('aucun défilement automatique (2,8 s sans action)', before === after)

// ============ C. LIEN VERS L'ARTICLE ============
await region().getByRole('link', { name: /Lire l’article/ }).click()
await page.waitForTimeout(600)
check('« Lire l’article » → page article', /\/actualites\/.+/.test(page.url()), page.url())

// ============ D. SÉLECTION ADMIN ============
await page.goto(`${BASE}/admin`, { waitUntil: 'networkidle' })
await page.fill('input[type="password"]', 'enerqis2026')
await page.getByRole('button', { name: 'Se connecter' }).click()
await page.waitForTimeout(700)
await page.getByRole('button', { name: /Articles/ }).click()
await page.waitForTimeout(500)

const beforeApi = await page.evaluate(() => fetch('/api/articles').then((r) => r.json()))
const selBefore = beforeApi.articles.filter((a) => a.ticker).length
await page.locator('button[title*="Retirer du bandeau"], button[title*="Retirer du carrousel"]').first().click()
await page.waitForTimeout(600)
const midApi = await page.evaluate(() => fetch('/api/articles').then((r) => r.json()))
const selMid = midApi.articles.filter((a) => a.ticker).length
check('désélection via admin', selMid === selBefore - 1, `${selBefore} → ${selMid}`)

await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
const n2 = await region().locator('[role="tab"]').count()
check('carrousel mis à jour (pastilles)', n2 === selMid, `${n2} pastilles`)

// Restauration
await page.goto(`${BASE}/admin`, { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
await page.getByRole('button', { name: /Articles/ }).click()
await page.waitForTimeout(500)
await page.locator('button[title*="Afficher dans le bandeau"], button[title*="Afficher dans le carrousel"]').first().click()
await page.waitForTimeout(600)
const endApi = await page.evaluate(() => fetch('/api/articles').then((r) => r.json()))
check('sélection restaurée', endApi.articles.filter((a) => a.ticker).length === selBefore)

// Champ image dans le formulaire
await page.locator('button[aria-label^="Modifier"]').first().click()
await page.waitForTimeout(400)
check(
  'champ image dans l’édition d’article (aperçu + téléverseur + URL)',
  (await page.locator('#a-image-url').isVisible()) &&
    (await page.locator('label[for="a-image-file"]').isVisible()),
)
await page.getByRole('button', { name: 'Annuler' }).click()

// ============ E. ÉDITION DES TEXTES ============
await page.getByRole('button', { name: /Textes/ }).click()
await page.waitForTimeout(500)
const headline = page.locator('#text-home\\.hero\\.headline')
await headline.fill('Titre QA carrousel {vert}vert{/vert}')
await page.getByRole('button', { name: /Enregistrer les textes/ }).click()
await page.waitForTimeout(700)
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
const h1 = await page.locator('h1').innerText()
check('texte éditable appliqué', h1.includes('Titre QA carrousel'), JSON.stringify(h1))

await page.goto(`${BASE}/admin`, { waitUntil: 'networkidle' })
await page.waitForTimeout(500)
await page.getByRole('button', { name: /Textes/ }).click()
await page.waitForTimeout(400)
await page.getByRole('button', { name: /Tout réinitialiser/ }).click()
await page.waitForTimeout(700)
await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
check('réinitialisation des textes', (await page.locator('h1').innerText()).includes('Votre expert de confiance'))

// ============ F. RESPONSIVE ============
for (const vp of [{ w: 390, h: 844, l: 'mobile' }, { w: 768, h: 1024, l: 'tablette' }]) {
  await page.setViewportSize({ width: vp.w, height: vp.h })
  await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  check(`pas de débordement (${vp.l})`, overflow <= 1, `overflow=${overflow}px`)
  const mb = await region().boundingBox()
  check(`carrousel présent en ${vp.l}`, mb.height >= 400, `h=${Math.round(mb.height)}`)
}

await browser.close()
const fails = results.filter((r) => !r.ok)
console.log(`\n=== RÉSUMÉ : ${results.length - fails.length}/${results.length} tests OK ===`)
if (fails.length) process.exitCode = 1
