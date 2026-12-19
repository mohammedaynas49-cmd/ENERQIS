/*
 * ============================================================
 *  API ENERQIS — fichier autonome (dev Vercel + Vite)
 *  Tout le code est inliné ici : la fonction Vercel doit être
 *  auto-suffisante (Vercel ne résout pas les imports hors de
 *  api/ en ESM). vite.config.ts importe routeApi depuis ce
 *  même fichier pour le développement local.
 * ============================================================
 */

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'


/**
 * Articles de départ (seed) — identiques pour le dev local et la production.
 * En production Supabase, ce seed ne sert que de repli tant que l'admin
 * n'a pas enregistré de contenu dans la table site_data.
 */

export const SEED_ARTICLES = [
  {
    id: 'a1',
    slug: 'iso-45001-versions-2018-mise-en-oeuvre',
    title: 'ISO 45001 : comment réussir la mise en œuvre de votre système de management SST',
    category: 'Normes ISO',
    image: '/images/about.jpg',
    date: '2026-11-12',
    ticker: true,
    excerpt:
      "Étapes clés, pièges à éviter et rôle du management dans le déploiement d'un système de management de la santé et de la sécurité au travail conforme à l'ISO 45001.",
    content:
      "La norme ISO 45001 constitue le référentiel international de référence pour les systèmes de management de la santé et de la sécurité au travail. Sa mise en œuvre réussie repose sur plusieurs piliers.\n\n1. L'engagement de la direction : sans implication forte du management, le système reste formel. La politique SST doit être une décision stratégique, suivie d'objectifs mesurables.\n\n2. L'analyse des dangers et l'évaluation des risques : c'est le cœur du système. Méthodes recommandées : ARBRE, AMDEC, matrices de criticité, observations de sécurité. Les résultats doivent piloter les plans d'action.\n\n3. La participation et consultation des travailleurs : l'ISO 45001 est la première norme ISO à rendre cette obligation explicite. Comités SST, enquêtes de sécurité, retours terrain : tout compte.\n\n4. La maîtrise opérationnelle : consignes de travail, permis, formation, contrôle des change (travaux sous-traités, situations d'urgence).\n\n5. La revue de direction et l'amélioration continue : indicateurs de performance (près-accidents, taux de fréquence, actions clôturées) et audit interne.\n\nENERQIS accompagne les organisations de la diagnostic initial jusqu'à la certification, avec un transfert de compétences réel vers vos équipes internes.",
  },
  {
    id: 'a2',
    slug: 'audit-energetique-5-gains-prioritaires',
    title: "Audit énergétique : 5 gains prioritaires souvent négligés dans l'industrie",
    category: 'Énergie',
    image: '/images/expertise-energie.jpg',
    date: '2026-10-28',
    ticker: true,
    excerpt:
      "Compresseurs, éclairage, régimes moteurs, pertes thermiques, pilotage : les postes de consommation où un audit révèle les retours sur investissement les plus rapides.",
    content:
      "Un audit énergétique bien conduit ne se limite pas à remplacer des luminaires. Voici cinq postes où nos missions révèlent régulièrement des gains significatifs.\n\n1. L'air comprimé : jusqu'à 30 % d'énergie gaspillée par des fuites et une surpression inutile. Une campagne de détection de fuites et un réglage de pression sont rentabilisés en quelques mois.\n\n2. Les régimes de moteurs : adapter la vitesse aux besoins réels via des variateurs fréquence offre fréquemment 15 à 40 % d'économie sur les pompes et ventilateurs.\n\n3. L'éclairage : combiner LED, détection de présence et zonage naturel. Le poste « éclairage » pèse encore lourd dans les sites tertiaires.\n\n4. La récupération de chaleur : les compresseurs et fours évacuent une chaleur valorisable pour le chauffage d'eau ou de locaux.\n\n5. Le pilotage énergétique : sans mesure, pas d'amélioration. Sous-comptage par atelier, tableaux de bord, objectifs par ligne de production.\n\nChaque recommandation de nos rapports d'audit est chiffrée : investissement, économie annuelle, délai de retour. Vous décidez avec des ordres de grandeur vérifiables.",
  },
  {
    id: 'a3',
    slug: 'iso-14001-enjeux-2026',
    title: "ISO 14001 : les nouveaux enjeux du management environnemental en 2026",
    category: 'Actualités réglementaires',
    image: '/images/references.jpg',
    date: '2026-10-03',
    ticker: true,
    excerpt:
      "Déchets, empreinte carbone, chaîne de valeur durable : comment la norme ISO 14001 évolue pour intégrer les attentes réglementaires et marché.",
    content:
      "L'ISO 14001 reste le socle du management environnemental, mais le contexte réglementaire évolue vite.\n\nLe Pacte vert européen et sa chaîne de valeur durable (CSRD) obligent désormais de collecter des données environnementales fiables au-delà des murs de l'entreprise. Votre système ISO 14001 doit produire ces données : consommations, déchets, émissions, substance chimique.\n\nPoints de vigilance pour 2026 :\n\n• La pensée lifecycle : l'aspect environnemental doit être évalué sur le cycle de vie complet, y compris fournisseurs et fin de vie des produits.\n\n• La préparation à la circularité : réparation, réemploi, écoconception deviennent des enjeux d'audit.\n\n• La preuve numérique : tableaux de bord, traçabilité des déchets, facteurs d'émission documentés.\n\n• La résilience : la norme ISO 14001:2015 attend des analyses de contexte qui intègrent les risques climatiques.\n\nNos consultants auditeurs vous aident à faire le point (diagnostic écarts) et à intégrer ces exigences sans surcharger votre système.",
  },
  {
    id: 'a4',
    slug: 'pmi-pratiques-pilotage-projet',
    title: "PMP & PMI : 7 bonnes pratiques de pilotage qui changent l’issue de vos projets",
    category: 'Management de projet',
    image: '/images/expertise-management.jpg',
    date: '2026-09-15',
    excerpt:
      "WBS, plan de risques, revues de projet : les pratiques du PMI Book qui structurent réellement le pilotage, illustrées par des cas concrets.",
    content:
      "Le PMBOK Guide offre un cadre ; c'est l'application qui fait la différence. Sept pratiques à systématiser.\n\n1. Décomposer avant de planifier : un WBS complet évite les « zone grise » entre lots et les conflits de périmètre.\n\n2. Une seule source de vérité : planning, risques et suivi dans le même outil, mis à jour par les responsables de lots, pas par le seul chef de projet.\n\n3. Le plan de risques vivant : top 10 des risques revu à chaque comité, avec propriétaires et réponses documentées (évitement, transfert, atténuation, acceptation).\n\n4. Les jalons de décision : séparer les jalons de livrables des jalons de go/no-go.\n\n5. L'analyse des déviations : écart coût-délai-périmètre analysé en cause racine, pas en sanction.\n\n6. Les revues de projet structurées : cap sur le périmètre, les risques, les parties prenantes, la qualité.\n\n7. La capitalisation : un retour d'expérience formalisé après chaque phase majeure.\n\nNos formations PMP préparent à la certification PMI et, surtout, à ces pratiques de terrain.",
  },
  {
    id: 'a5',
    slug: 'habilitation-electrique-chantier',
    title: "Habilitation électrique : ce que dit vraiment la réglementation pour vos chantiers",
    category: 'Sécurité',
    image: '/images/expertise-securite.jpg',
    date: '2026-08-20',
    excerpt:
      "B1V, BC, H1 : décryptage des habilitations, obligations de l'employeur et moyens de vérification sur le terrain.",
    content:
      "L'habilitation électrique est l'un des dispositifs les plus souvent mal maîtrisés lors des contrôles SST.\n\nRappel du cadre : l'habilitation est délivrée par l'employeur (et non par un organisme de formation) sur la base d'une évaluation des compétences. La formation n'est qu'un préalable.\n\nÀ vérifier sur le terrain :\n\n• La correspondance entre les symboles d'habilitation (B1V, BC, H1, E0…) et les tâches réellement confiées.\n\n• La limitation de tension et d'énergie prescrite pour chaque intervention.\n\n• L'actualisation : contrôle périodique, changement de situation (nouvel équipement, nouvelle installation).\n\n• Le suivi des habilitations dans un registre, avec dates et niveaux.\n\nNos missions combinent formation, mise en situation sur vos installations et revue documentaire pour sécuriser réellement vos interventions.",
  },
  {
    id: 'a6',
    slug: 'developpement-durable-indicateurs',
    title: "Développement durable : choisir les indicateurs qui comptent vraiment",
    category: 'Études de cas',
    image: '/images/services.jpg',
    date: '2026-07-30',
    excerpt:
      "RSE, ISO 26000, reporting extra-financier : comment construire un panel d'indicateurs utiles plutôt qu'une liste de chiffres décoratifs.",
    content:
      "Le reporting extra-financier impose aujourd'hui des données fiables, comparables et auditées. Comment choisir ?\n\nLe principe : chaque indicateur doit être lié à un enjeu matériel, avoir un propriétaire, une méthode de collecte et une fréquence de mise à jour. Sinon, il ne survit pas au premier exercice.\n\nUn panel utile combine :\n\n• Des indicateurs d'impact : émissions de gaz à effet de serre (scopes 1-2-3 selon la maturité), consommations d'eau et d'énergie, taux de valorisation des déchets.\n\n• Des indicateurs de performance sociale : taux d'accident, heures de formation, écart salarial, santé au travail.\n\n• Des indicateurs de gouvernance : audit, éthique, chaîne de valeur responsable.\n\n• Des indicateurs métier : part du chiffre d'affaires « vert », projets conformes aux critères environnementaux.\n\nNotre accompagnement démarre par un diagnostic de maturité data, puis construit le tableau de bord de bord avec vos équipes finance et QHSE.",
  },
]


/**
 * ============================================================
 *  COUCHE DE STOCKAGE UNIFIÉE
 *  - Local (développement) : fichiers JSON dans data/
 *  - Production (Vercel + Supabase) : table `site_data` (jsonb)
 *    et bucket de stockage `site-images` pour les images.
 *  Le basculement est automatique : dès que SUPABASE_URL et
 *  SUPABASE_SERVICE_ROLE_KEY sont définis, Supabase est utilisé.
 * ============================================================
 */

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PUBLIC_DIR = path.join(__dirname, '..', 'public')
const DATA_DIR = path.join(__dirname, '..', 'data')

export const SUPABASE_URL = process.env.SUPABASE_URL ?? ''
export const SUPABASE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY ?? ''
export const hasSupabase = Boolean(SUPABASE_URL && SUPABASE_KEY)

/** Mot de passe administrateur côté serveur (recommandé en production). */
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? ''

/** Sur Vercel, le système de fichiers des fonctions est en lecture seule. */
export const isVercel = Boolean(process.env.VERCEL)

function ensureData() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true })
}

export function readJsonSync<T>(file: string, fallback: T): T {
  ensureData()
  const p = path.join(DATA_DIR, file)
  if (!fs.existsSync(p)) return fallback
  try {
    return JSON.parse(fs.readFileSync(p, 'utf-8')) as T
  } catch {
    return fallback
  }
}

export function writeJsonSync(file: string, value: unknown) {
  ensureData()
  fs.writeFileSync(path.join(DATA_DIR, file), JSON.stringify(value, null, 2), 'utf-8')
}

export function deleteJsonSync(file: string) {
  const p = path.join(DATA_DIR, file)
  if (fs.existsSync(p)) fs.unlinkSync(p)
}

/* ---------- Supabase (REST via service role) ---------- */

async function sbGet<T>(id: string): Promise<T | null> {
  const res = await fetch(
    `${SUPABASE_URL}/rest/v1/site_data?id=eq.${encodeURIComponent(id)}&select=data`,
    { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } },
  )
  if (!res.ok) throw new Error(`Supabase lecture ${id} : HTTP ${res.status}`)
  const rows = (await res.json()) as { data: T }[]
  return rows[0]?.data ?? null
}

async function sbSet(id: string, value: unknown): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/site_data`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_KEY,
      Authorization: `Bearer ${SUPABASE_KEY}`,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=minimal',
    },
    body: JSON.stringify({ id, data: value, updated_at: new Date().toISOString() }),
  })
  if (!res.ok) throw new Error(`Supabase écriture ${id} : HTTP ${res.status} — ${await res.text()}`)
}

async function sbDelete(id: string): Promise<void> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/site_data?id=eq.${encodeURIComponent(id)}`, {
    method: 'DELETE',
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
  })
  if (!res.ok) throw new Error(`Supabase suppression ${id} : HTTP ${res.status}`)
}

/* ---------- API unifiée ---------- */

/** Lecture : Supabase si configuré, sinon fichier JSON local. */
export async function getData<T>(file: string, fallback: T): Promise<T> {
  if (hasSupabase) return (await sbGet<T>(file)) ?? fallback
  return readJsonSync(file, fallback)
}

/** Écriture complète d'une clé de contenu. */
export async function setData(file: string, value: unknown): Promise<void> {
  if (hasSupabase) return sbSet(file, value)
  writeJsonSync(file, value)
}

/** Suppression (= retour aux valeurs par défaut du code). */
export async function deleteData(file: string): Promise<void> {
  if (hasSupabase) return sbDelete(file)
  deleteJsonSync(file)
}


/**
 * ============================================================
 *  ROUTEUR API PARTAGÉ
 *  Utilisé par :
 *   - le middleware Vite en développement (vite.config.ts)
 *   - les fonctions Vercel en production (api/[[...slug]].ts)
 *  Mêmes règles, mêmes réponses dans les deux environnements.
 * ============================================================
 */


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
      if (buf.length > MAX_UPLOAD) return send(400, { error: 'Image trop volumineuse (3 Mo maximum).' })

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


/**
 * Fonction Vercel unique — attrape toutes les routes /api/*.
 * Même logique que le middleware de développement (vite.config.ts).
 */
export default async function handler(
  req: {
    method?: string
    url?: string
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
  // Parsing par req.url : le paramètre query.slug n'est pas
  // renseigné de façon fiable par le runtime Vercel.
  const pathOnly = (req.url || '/api').split('?')[0]
  const url = pathOnly.startsWith('/api') ? pathOnly.slice(4) || '/' : pathOnly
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
