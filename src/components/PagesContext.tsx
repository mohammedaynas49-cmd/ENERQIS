import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { EXPERTISES } from '../data/expertises'
import { SERVICES } from '../data/services'
import { FORMATIONS } from '../data/formations'
import { REFERENCES } from '../data/references'
import type { Expertise, Service, Formation, Reference } from '../data/types'
import { adminFetch } from '../lib/api'

/**
 * ============================================================
 *  CONTENU DES PAGES ÉDITABLE DEPUIS L'ADMINISTRATION
 *  (/admin → Pages). Valeurs par défaut = fichiers src/data ;
 *  les modifications enregistrées dans l'admin priment par-
 *  dessus (stockage : data/pages.json en dev, Supabase en prod).
 * ============================================================
 */

export type PageKey = 'expertises' | 'services' | 'formations' | 'references'

export const PAGE_LABELS: Record<PageKey, string> = {
  expertises: 'Expertises',
  services: 'Services',
  formations: 'Formations',
  references: 'Références',
}

interface PagesOverrides {
  expertises?: Expertise[]
  services?: Service[]
  formations?: Formation[]
  references?: Reference[]
}

interface PagesContextValue {
  expertises: Expertise[]
  services: Service[]
  formations: Formation[]
  references: Reference[]
  /** True si l'admin a remplacé le contenu d'origine. */
  overridden: Record<PageKey, boolean>
  loading: boolean
  /** Enregistrer une section entière (remplace le contenu par défaut). */
  saveCollection: (key: PageKey, value: unknown[]) => Promise<boolean>
  /** Réinitialiser une section aux valeurs d'origine. */
  resetCollection: (key: PageKey) => Promise<boolean>
}

const PagesContext = createContext<PagesContextValue | null>(null)

export function PagesProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<PagesOverrides>({})
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/pages')
      if (res.ok) {
        const data = (await res.json()) as { pages?: PagesOverrides }
        setOverrides(data.pages ?? {})
      }
    } catch {
      // réseau indisponible → contenu d'origine
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const saveCollection = useCallback(async (key: PageKey, value: unknown[]) => {
    try {
      const res = await adminFetch(`/api/pages/${key}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ value }),
      })
      if (res.ok) {
        setOverrides((o) => ({ ...o, [key]: value as never }))
        return true
      }
      return false
    } catch {
      return false
    }
  }, [])

  const resetCollection = useCallback(async (key: PageKey) => {
    try {
      const res = await adminFetch(`/api/pages/${key}`, { method: 'DELETE' })
      if (res.ok) {
        setOverrides((o) => {
          const next = { ...o }
          delete next[key]
          return next
        })
        return true
      }
      return false
    } catch {
      return false
    }
  }, [])

  const value = useMemo<PagesContextValue>(
    () => ({
      expertises: overrides.expertises ?? EXPERTISES,
      services: overrides.services ?? SERVICES,
      formations: overrides.formations ?? FORMATIONS,
      references: overrides.references ?? REFERENCES,
      overridden: {
        expertises: Array.isArray(overrides.expertises),
        services: Array.isArray(overrides.services),
        formations: Array.isArray(overrides.formations),
        references: Array.isArray(overrides.references),
      },
      loading,
      saveCollection,
      resetCollection,
    }),
    [overrides, loading, saveCollection, resetCollection],
  )

  return <PagesContext.Provider value={value}>{children}</PagesContext.Provider>
}

export function usePages(): PagesContextValue {
  const ctx = useContext(PagesContext)
  if (!ctx) throw new Error('usePages doit être utilisé dans <PagesProvider>')
  return ctx
}
