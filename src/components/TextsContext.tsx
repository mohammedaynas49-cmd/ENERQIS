import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { DEFAULT_TEXTS } from '../data/texts'
import { adminFetch } from '../lib/api'

interface TextsContextValue {
  /** Textes fusionnés : défauts + modifications de l'admin. */
  texts: Record<string, string>
  loading: boolean
  /** Recharger les modifications depuis le serveur. */
  refresh: () => Promise<void>
  /** Enregistrer tous les textes (PUT). */
  saveAll: (next: Record<string, string>) => Promise<boolean>
  /** Réinitialiser tous les textes (DELETE → défauts). */
  resetAll: () => Promise<boolean>
}

const TextsContext = createContext<TextsContextValue | null>(null)

/**
 * Fournit les textes éditables du site.
 * Les valeurs par défaut s'affichent immédiatement ; les
 * overrides de l'admin arrivent ensuite sans clignotement.
 */
export function TextsProvider({ children }: { children: ReactNode }) {
  const [overrides, setOverrides] = useState<Record<string, string>>({})
  const [loading, setLoading] = useState(true)

  const refresh = useCallback(async () => {
    try {
      const res = await fetch('/api/texts')
      if (res.ok) {
        const data = (await res.json()) as { texts?: Record<string, string> }
        setOverrides(data.texts ?? {})
      }
    } catch {
      // réseau indisponible → on garde les défauts
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void refresh()
  }, [refresh])

  const saveAll = useCallback(async (next: Record<string, string>) => {
    try {
      const res = await adminFetch('/api/texts', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      })
      if (res.ok) {
        setOverrides(next)
        return true
      }
      return false
    } catch {
      return false
    }
  }, [])

  const resetAll = useCallback(async () => {
    try {
      const res = await adminFetch('/api/texts', { method: 'DELETE' })
      if (res.ok) {
        setOverrides({})
        return true
      }
      return false
    } catch {
      return false
    }
  }, [])

  const value = useMemo<TextsContextValue>(
    () => ({ texts: { ...DEFAULT_TEXTS, ...overrides }, loading, refresh, saveAll, resetAll }),
    [overrides, loading, refresh, saveAll, resetAll],
  )

  return <TextsContext.Provider value={value}>{children}</TextsContext.Provider>
}

export function useTexts(): TextsContextValue {
  const ctx = useContext(TextsContext)
  if (!ctx) throw new Error('useTexts doit être utilisé dans <TextsProvider>')
  return ctx
}
