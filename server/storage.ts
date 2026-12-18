import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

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
