import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { SEED_ARTICLES } from './seed'
import {
  getData,
  setData,
  deleteData,
  hasSupabase,
  SUPABASE_URL,
  SUPABASE_KEY,
  ADMIN_PASSWORD,
  isVercel,
} from './storage'

/**
 * ============================================================
 *  ROUTEUR API PARTAGÉ
 *  Utilisé par :
 *   - le middleware Vite en développement (vite.config.ts)
 *   - les fonctions Vercel en production (api/[[...slug]].ts)
 *  Mêmes règles, mêmes réponses dans les deux environnements.
 * ============================================================
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = path.join(__dirname, '..', 'public')

export type ApiResult = { status: number; json: Record<string, unknown> }

type Message = {
  id: string
  type: 'contact' | 'devis' | 'formation' | 'newsletter'
  createdAt: string
  read: boolean
  [k: string]: unknown
}

type PageKey = 'expertises' | 'services' | 'formations' | 'references'
const PAGE_KEYS: PageKey[] = ['expertises', 'services', 'formations', 'references']
type PagesData = Partial<Record<PageKey, unknown[]>>

const IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif']
const MAX_UPLOAD = 5 * 1024 * 1024 // 5 Mo

const send = (status: number, json: Record<string, unknown>): ApiResult => ({ status, json })

/**
 * Contrôle d'accès.
 * Si ADMIN_PASSWORD est défini côté serveur, tout est protégé sauf :
 *  - les GET publics (textes, articles, pages — nécessaires au rendu du site)
 *  - POST /messages (formulaire de contact, public)
 * En développement (variable absente), l'API reste ouverte comme avant.
 */
function authorized(method: string, url: string, header?: string): boolean {
  if (!ADMIN_PASSWORD) return true
  const isPublic =
    (method === 'GET' && !url.startsWith('/messages')) || (method === 'POST' && url === '/messages')
  if (isPublic) return true
  return header === ADMIN_PASSWORD
}

export async function routeApi(
  method: string,
  url: string,
  body: Record<string, unknown>,
  adminHeader?: string,
): Promise<ApiResult> {
  try {
    if (!authorized(method, url, adminHeader)) {
      return send(401, { error: 'Non autorisé — mot de passe administrateur invalide.' })
    }
    const data = () => body ?? {}

    /* ---------------- Messages (contact / devis / formation / newsletter) ---------------- */
    if (method === 'POST' && url === '/messages') {
      const d = data()
      const type = (d.type as Message['type']) || 'contact'
      if (!['contact', 'devis', 'formation', 'newsletter'].includes(type)) {
        return send(400, { error: 'Type de message invalide.' })
      }
      // Protection antispam simple : honeypot ignoré silencieusement
      if (d.website) return send(200, { ok: true })
      const email = String(d.email || '').trim()
      if (type !== 'newsletter' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return send(400, { error: 'Adresse e-mail invalide.' })
      }
      if (type !== 'newsletter' && !String(d.message || '').trim()) {
        return send(400, { error: 'Le message est requis.' })
      }
      const messages = await getData<Message[]>('messages.json', [])
      const msg: Message = {
        id: `m_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
        type,
        createdAt: new Date().toISOString(),
        read: false,
        ...d,
      }
      messages.unshift(msg)
      await setData('messages.json', messages.slice(0, 500))
      return send(200, { ok: true, id: msg.id })
    }

    if (method === 'GET' && url === '/messages') {
      return send(200, { messages: await getData<Message[]>('messages.json', []) })
    }

    if (method === 'PATCH' && url.startsWith('/messages/')) {
      const id = url.slice('/messages/'.length)
      const messages = await getData<Message[]>('messages.json', [])
      const m = messages.find((x) => x.id === id)
      if (!m) return send(404, { error: 'Message introuvable.' })
      m.read = !m.read
      await setData('messages.json', messages)
      return send(200, { ok: true, message: m })
    }

    if (method === 'DELETE' && url.startsWith('/messages/')) {
      const id = url.slice('/messages/'.length)
      const messages = await getData<Message[]>('messages.json', [])
      await setData(
        'messages.json',
        messages.filter((x) => x.id !== id),
      )
      return send(200, { ok: true })
    }

    /* ---------------- Articles ---------------- */
    if (method === 'GET' && url === '/articles') {
      const all = await getData<typeof SEED_ARTICLES>('articles.json', SEED_ARTICLES)
      // Normalisation : ticker = false par défaut si absent
      return send(200, { articles: all.map((a) => ({ ticker: false, ...a })) })
    }

    if (method === 'POST' && url === '/articles') {
      const d = data()
      if (!d.title || !d.slug) return send(400, { error: 'Titre et slug requis.' })
      const articles = await getData<typeof SEED_ARTICLES>('articles.json', SEED_ARTICLES)
      const article = {
        id: `a_${Date.now()}`,
        slug: String(d.slug),
        title: String(d.title),
        category: String(d.category || 'Actualités'),
        date: String(d.date || new Date().toISOString().slice(0, 10)),
        excerpt: String(d.excerpt || ''),
        content: String(d.content || ''),
        ticker: Boolean(d.ticker),
        image: String(d.image || ''),
      }
      articles.unshift(article)
      await setData('articles.json', articles)
      return send(200, { ok: true, article })
    }

    if (method === 'PUT' && url.startsWith('/articles/')) {
      const id = url.slice('/articles/'.length)
      const d = data()
      const articles = await getData<typeof SEED_ARTICLES>('articles.json', SEED_ARTICLES)
      const idx = articles.findIndex((a) => a.id === id)
      if (idx === -1) return send(404, { error: 'Article introuvable.' })
      articles[idx] = { ...articles[idx], ...(d as (typeof articles)[0]) }
      await setData('articles.json', articles)
      return send(200, { ok: true, article: articles[idx] })
    }

    if (method === 'DELETE' && url.startsWith('/articles/')) {
      const id = url.slice('/articles/'.length)
      const articles = await getData<typeof SEED_ARTICLES>('articles.json', SEED_ARTICLES)
      await setData(
        'articles.json',
        articles.filter((a) => a.id !== id),
      )
      return send(200, { ok: true })
    }

    /* ---------------- Textes du site ---------------- */
    if (method === 'GET' && url === '/texts') {
      return send(200, { texts: await getData<Record<string, string>>('texts.json', {}) })
    }

    if (method === 'PUT' && url === '/texts') {
      const d = data()
      if (!d || typeof d !== 'object' || Array.isArray(d)) {
        return send(400, { error: 'Format de textes invalide.' })
      }
      await setData('texts.json', d)
      return send(200, { ok: true })
    }

    if (method === 'DELETE' && url === '/texts') {
      await deleteData('texts.json')
      return send(200, { ok: true, reset: true })
    }

    /* ---------------- Pages (expertises / services / formations / références) ---------------- */
    if (method === 'GET' && url === '/pages') {
      const pages = await getData<PagesData>('pages.json', {})
      return send(200, { pages })
    }

    if (method === 'PUT' && url.startsWith('/pages/')) {
      const key = url.slice('/pages/'.length) as PageKey
      if (!PAGE_KEYS.includes(key)) return send(400, { error: 'Section de page inconnue.' })
      const value = data().value
      if (!Array.isArray(value)) return send(400, { error: 'Format invalide : un tableau est attendu.' })
      const pages = await getData<PagesData>('pages.json', {})
      pages[key] = value
      await setData('pages.json', pages)
      return send(200, { ok: true, key })
    }

    if (method === 'DELETE' && url.startsWith('/pages/')) {
      const key = url.slice('/pages/'.length) as PageKey
      if (!PAGE_KEYS.includes(key)) return send(400, { error: 'Section de page inconnue.' })
      const pages = await getData<PagesData>('pages.json', {})
      delete pages[key]
      if (Object.keys(pages).length === 0) await deleteData('pages.json')
      else await setData('pages.json', pages)
      return send(200, { ok: true, reset: true, key })
    }

    /* ---------------- Téléversement d'images ---------------- */
    if (method === 'POST' && url === '/upload') {
      const d = data()
      const name = String(d.name || 'image')
      const type = String(d.type || '')
      const b64 = String(d.data || '')
      if (!IMAGE_TYPES.includes(type)) {
        return send(400, { error: 'Format non pris en charge (JPEG, PNG, WebP, GIF ou AVIF).' })
      }
      const buf = Buffer.from(b64, 'base64')
      if (!buf.length) return send(400, { error: 'Fichier vide.' })
      if (buf.length > MAX_UPLOAD) return send(400, { error: 'Image trop volumineuse (5 Mo maximum).' })

      const safe =
        name
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9.-]+/g, '-')
          .replace(/(^-|-$)/g, '')
          .slice(-80) || 'image'
      const file = `${Date.now()}-${safe}`

      // Production avec Supabase → bucket public site-images
      if (hasSupabase) {
        const res = await fetch(`${SUPABASE_URL}/storage/v1/object/site-images/uploads/${file}`, {
          method: 'POST',
          headers: {
            apikey: SUPABASE_KEY,
            Authorization: `Bearer ${SUPABASE_KEY}`,
            'Content-Type': type,
          },
          body: buf,
        })
        if (!res.ok) return send(500, { error: `Téléversement impossible (Supabase HTTP ${res.status}).` })
        return send(200, {
          ok: true,
          url: `${SUPABASE_URL}/storage/v1/object/public/site-images/uploads/${file}`,
        })
      }

      // Vercel sans Supabase → disque non persistant : on refuse proprement
      if (isVercel) {
        return send(500, {
          error: 'Stockage d’images non configuré : définissez SUPABASE_URL et SUPABASE_SERVICE_ROLE_KEY.',
        })
      }

      // Développement local → public/uploads/
      const dir = path.join(PUBLIC_DIR, 'uploads')
      fs.mkdirSync(dir, { recursive: true })
      fs.writeFileSync(path.join(dir, file), buf)
      return send(200, { ok: true, url: `/uploads/${file}` })
    }

    return send(404, { error: 'Route API inconnue.' })
  } catch (e) {
    return send(500, { error: 'Erreur serveur.', detail: String(e) })
  }
}
