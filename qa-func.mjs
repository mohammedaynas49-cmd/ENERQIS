/* QA fonctionnelle : assertions automatisées sur le site ENERQIS. */
import { createRequire } from 'node:module'
const require = createRequire('/opt/playwright/node_modules/')
const { chromium } = require('playwright')

const BASE = 'http://localhost:5173'
const results = []
const check = (name, ok, info = '') => {
  results.push({ name, ok, info })
  console.log(`${ok ? 'PASS' : 'FAIL'} — ${name}${info ? ' | ' + info : ''}`)
}

const browser = await chromium.launch()

// ---------- 1. Pas de débordement horizontal (mobile & desktop) ----------
for (const vp of [
  { w: 390, h: 844, label: 'mobile390' },
  { w: 768, h: 1024, label: 'tablette768' },
  { w: 1440, h: 900, label: 'desktop1440' },
]) {
  const ctx = await browser.newContext({ viewport: { width: vp.w, height: vp.h } })
  const page = await ctx.newPage()
  for (const path of ['/', '/expertises', '/expertises/energie', '/services', '/formation', '/references', '/actualites', '/contact', '/a-propos']) {
    await page.goto(BASE + path, { waitUntil: 'networkidle' })
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
    check(`pas de débordement horizontal ${vp.label} ${path}`, overflow <= 1, `overflow=${overflow}px`)
  }
  await ctx.close()
}

// ---------- 2. Navigation ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  check('menu bureau visible en 1440', await page.locator('nav[aria-label="Navigation principale"]').isVisible())
  const navLinks = await page.locator('nav[aria-label="Navigation principale"] a').count()
  check('8 entrées + CTA dans le menu', navLinks >= 9, `liens=${navLinks}`)
  // Sous-menu expertises au survol
  await page.hover('nav[aria-label="Navigation principal"] >> text=Expertises').catch(() => {})
  await page.getByRole('link', { name: /Expertises/ }).first().hover()
  await page.waitForTimeout(400)
  const subVisible = await page.getByRole('link', { name: 'Toutes nos expertises' }).isVisible().catch(() => false)
  check('sous-menu Expertises au survol', subVisible)
  // CTA devis toujours présent
  check('CTA « Demander un devis » visible', await page.getByRole('link', { name: /Demander un devis/i }).first().isVisible())
  await ctx.close()
}

// ---------- 3. Menu mobile ----------
{
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } })
  const page = await ctx.newPage()
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  const burger = page.getByRole('button', { name: /Ouvrir le menu/ })
  check('bouton burger visible en mobile', await burger.isVisible())
  await burger.click()
  await page.waitForTimeout(400)
  const panelLink = page.locator('nav[aria-label="Navigation mobile"] a', { hasText: 'À propos' })
  check('panneau mobile ouvert avec liens', await panelLink.isVisible())
  // Fermeture après navigation
  await panelLink.click()
  await page.waitForTimeout(500)
  check('navigation mobile → page À propos', page.url().includes('/a-propos'))
  await ctx.close()
}

// ---------- 4. Filtre références ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE + '/references', { waitUntil: 'networkidle' })
  const total = await page.locator('article').count()
  await page.getByRole('button', { name: /Santé & sécurité/ }).click()
  await page.waitForTimeout(300)
  const filtered = await page.locator('article').count()
  check('filtre Références « Santé & sécurité »', filtered === 2 && filtered < total, `total=${total} filtré=${filtered}`)
  // Modal fiche projet
  await page.getByRole('button', { name: /Voir la fiche projet/ }).first().click()
  await page.waitForTimeout(500)
  const modal = await page.getByRole('dialog').isVisible().catch(() => false)
  check('modale fiche projet ouverte', modal)
  await page.getByRole('button', { name: 'Fermer', exact: true }).click()
  await page.waitForTimeout(900)
  check('modale fermée', !(await page.getByRole('dialog').isVisible().catch(() => false)))
  await ctx.close()
}

// ---------- 5. Fiche formation dépliable + pré-remplissage ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE + '/formation', { waitUntil: 'networkidle' })
  const firstFiche = page.getByRole('button', { name: 'Voir la fiche' }).first()
  await firstFiche.click()
  await page.waitForTimeout(500)
  const expanded = await firstFiche.getAttribute('aria-expanded')
  check('fiche formation dépliée', expanded === 'true')
  const programmeVisible = await page.getByText('Maîtriser la structure et les exigences').isVisible().catch(() => false)
  check('contenu de la fiche visible (ISO 45001)', programmeVisible)
  // Bouton demande → scroll + pré-remplissage
  await page.getByRole('link', { name: /Demander cette formation/ }).first().click()
  await page.waitForTimeout(900)
  const msg = await page.locator('#formation-message').inputValue().catch(() => '')
  check('formulaire pré-rempli via ?formation=', msg.includes('ISO 45001'), msg.slice(0, 60))
  await ctx.close()
}

// ---------- 6. Formulaire de contact (envoi réel) ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE + '/contact', { waitUntil: 'networkidle' })
  await page.waitForTimeout(2800) // délai antispam
  await page.fill('#contact-prenom', 'Amine')
  await page.fill('#contact-nom', 'Test QA')
  await page.fill('#contact-email', 'amine.test@example.com')
  await page.fill('#contact-tel', '+212600000000')
  await page.selectOption('#contact-domaine', { index: 1 })
  await page.fill('#contact-message', 'Message de test QA — demande de renseignements sur un audit énergétique.')
  await page.getByRole('button', { name: /Envoyer le message/ }).click()
  await page.waitForTimeout(1500)
  const ok = await page.getByText('Message envoyé !').isVisible().catch(() => false)
  check('formulaire de contact → confirmation', ok)
  // Vérifier que le message est bien stocké côté serveur
  const res = await page.evaluate(() => fetch('/api/messages').then((r) => r.json()))
  const stored = res.messages.some((m) => m.nom === 'Test QA')
  check('message enregistré dans l’API', stored, `total=${res.messages.length}`)
  await ctx.close()
}

// ---------- 7. Administration ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' })
  check('écran de connexion admin', await page.getByText('Administration ENERQIS').isVisible())
  await page.fill('input[type="password"]', 'mauvais')
  await page.getByRole('button', { name: 'Se connecter' }).click()
  await page.waitForTimeout(300)
  check('mauvais mot de passe rejeté', await page.getByText('Mot de passe incorrect.').isVisible())
  await page.fill('input[type="password"]', 'enerqis2026')
  await page.getByRole('button', { name: 'Se connecter' }).click()
  await page.waitForTimeout(800)
  const seesMessage = await page.getByText('Test QA').first().isVisible().catch(() => false)
  check('admin connecté + message QA listé', seesMessage)
  // Onglet articles + création
  await page.getByRole('button', { name: /Articles/ }).click()
  await page.waitForTimeout(400)
  await page.getByRole('button', { name: /Nouvel article/ }).click()
  await page.waitForTimeout(300)
  await page.fill('#a-title', 'Article de test QA')
  await page.fill('#a-ex', 'Extrait de test.')
  await page.fill('#a-content', 'Premier paragraphe de test.\n\nSecond paragraphe de test.')
  await page.getByRole('button', { name: /Enregistrer/ }).click()
  await page.waitForTimeout(800)
  const created = await page.getByText('Article de test QA').first().isVisible().catch(() => false)
  check('création d’article via admin', created)
  // L'article apparaît sur /actualites
  await page.goto(BASE + '/actualites', { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  const listed = await page.getByText('Article de test QA').first().isVisible().catch(() => false)
  check('article publié visible sur /actualites', listed)
  // Nettoyage : supprimer l'article de test
  await page.goto(BASE + '/admin', { waitUntil: 'networkidle' })
  await page.waitForTimeout(500)
  await page.getByRole('button', { name: /Articles/ }).click()
  await page.waitForTimeout(400)
  page.once('dialog', (d) => d.accept())
  const row = page.locator('article', { hasText: 'Article de test QA' })
  await row.getByRole('button', { name: /Supprimer/ }).click()
  await page.waitForTimeout(600)
  const gone = !(await page.getByText('Article de test QA').first().isVisible().catch(() => false))
  check('suppression d’article', gone)
  await ctx.close()
}

// ---------- 8. Accessibilité de base + SEO ----------
{
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  const page = await ctx.newPage()
  await page.goto(BASE + '/', { waitUntil: 'networkidle' })
  const h1 = await page.locator('h1').count()
  check('un seul H1 par page (accueil)', h1 === 1, `h1=${h1}`)
  const title = await page.title()
  check('titre de page SEO', title.includes('ENERQIS') && title.length > 30, title.slice(0, 60))
  const desc = await page.locator('meta[name="description"]').getAttribute('content')
  check('meta description présente', !!desc && desc.length > 50)
  const lang = await page.locator('html').getAttribute('lang')
  check('lang=fr', lang === 'fr')
  // Images sans alt
  const imgsNoAlt = await page.evaluate(() => [...document.images].filter((i) => i.getAttribute('alt') === null).length)
  check('toutes les images ont un attribut alt', imgsNoAlt === 0, `sans alt=${imgsNoAlt}`)
  await ctx.close()
}

await browser.close()

const fails = results.filter((r) => !r.ok)
console.log(`\n=== RÉSUMÉ : ${results.length - fails.length}/${results.length} tests OK ===`)
if (fails.length) {
  console.log('ÉCHECS :')
  fails.forEach((f) => console.log(' -', f.name, f.info))
  process.exitCode = 1
}
