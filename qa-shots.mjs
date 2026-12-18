/* Capture QA : déclenche les animations de défilement puis photographie les pages. */
import { createRequire } from 'node:module'
const require = createRequire('/opt/playwright/node_modules/')
const { chromium } = require('playwright')

const BASE = 'http://localhost:5173'

async function shoot(page, url, file) {
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.waitForTimeout(600)
  // Défilement progressif pour déclencher whileInView
  await page.evaluate(async () => {
    const step = 600
    const delay = (ms) => new Promise((r) => setTimeout(r, ms))
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y)
      await delay(120)
    }
    window.scrollTo(0, document.body.scrollHeight)
    await delay(400)
    window.scrollTo(0, 0)
    await delay(400)
  })
  await page.waitForTimeout(800)
  await page.screenshot({ path: file, fullPage: true })
  console.log('OK', file)
}

const browser = await chromium.launch()
const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } })
const page = await desktop.newPage()

await shoot(page, `${BASE}/`, 'shot-home-scroll.png')
await shoot(page, `${BASE}/expertises/energie`, 'shot-energie-scroll.png')
await shoot(page, `${BASE}/references`, 'shot-references-scroll.png')
await shoot(page, `${BASE}/formation`, 'shot-formation-scroll.png')
await shoot(page, `${BASE}/contact?type=devis`, 'shot-contact-scroll.png')
await shoot(page, `${BASE}/actualites`, 'shot-actualites-scroll.png')

const mobile = await browser.newContext({ viewport: { width: 390, height: 844 } })
const mpage = await mobile.newPage()
await shoot(mpage, `${BASE}/`, 'shot-mobile-scroll.png')

await browser.close()
console.log('DONE')
