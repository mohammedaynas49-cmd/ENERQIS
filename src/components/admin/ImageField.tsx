import { useRef, useState } from 'react'
import { ImageUp, Link2, Loader2, X } from 'lucide-react'
import { adminFetch } from '../../lib/api'

const MAX_SIZE = 5 * 1024 * 1024 // 5 Mo

interface ImageFieldProps {
  id: string
  label: string
  value: string
  onChange: (url: string) => void
  hint?: string
}

/**
 * Champ d'image : aperçu + téléversement direct (drag & drop
 * simplifié via sélecteur de fichier) + saisie manuelle d'une
 * URL/chemin en complément.
 */
export function ImageField({ id, label, value, onChange, hint }: ImageFieldProps) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)

  async function onFile(file: File | undefined) {
    if (!file) return
    if (!file.type.startsWith('image/')) {
      setError('Veuillez choisir un fichier image.')
      return
    }
    if (file.size > MAX_SIZE) {
      setError('Image trop volumineuse (5 Mo maximum).')
      return
    }
    setBusy(true)
    setError('')
    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = () => resolve(String(reader.result))
        reader.onerror = () => reject(new Error('Lecture impossible'))
        reader.readAsDataURL(file)
      })
      const base64 = dataUrl.split(',')[1] ?? ''
      const res = await adminFetch('/api/upload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: file.name, type: file.type, data: base64 }),
      })
      const json = (await res.json()) as { ok?: boolean; url?: string; error?: string }
      if (res.ok && json.url) onChange(json.url)
      else setError(json.error || 'Téléversement impossible.')
    } catch {
      setError('Téléversement impossible.')
    } finally {
      setBusy(false)
      if (fileRef.current) fileRef.current.value = ''
    }
  }

  return (
    <div>
      <span className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-navy/60">
        {label}
      </span>

      <div className="flex flex-wrap items-start gap-4">
        {/* Aperçu */}
        <div className="relative h-24 w-36 shrink-0 overflow-hidden rounded-xl bg-mist ring-1 ring-navy/10">
          {value ? (
            <>
              <img src={value} alt="" className="h-full w-full object-cover" />
              <button
                type="button"
                onClick={() => onChange('')}
                aria-label="Retirer l’image"
                className="absolute right-1.5 top-1.5 rounded-full bg-navy/85 p-1 text-white transition hover:bg-red-600"
              >
                <X size={12} aria-hidden />
              </button>
            </>
          ) : (
            <span className="flex h-full w-full items-center justify-center text-[0.65rem] font-bold uppercase tracking-wider text-navy/40">
              Aucune image
            </span>
          )}
        </div>

        {/* Téléversement */}
        <div className="min-w-44 flex-1">
          <input
            ref={fileRef}
            id={`${id}-file`}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif,image/avif"
            className="sr-only"
            onChange={(e) => void onFile(e.target.files?.[0])}
          />
          <label
            htmlFor={`${id}-file`}
            className={`inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] transition ${
              busy
                ? 'cursor-wait bg-mist text-navy/50'
                : 'bg-turquoise/10 text-turquoise-dark ring-1 ring-turquoise/30 hover:bg-turquoise hover:text-white'
            }`}
          >
            {busy ? <Loader2 size={14} className="animate-spin" aria-hidden /> : <ImageUp size={14} aria-hidden />}
            {busy ? 'Envoi en cours…' : 'Téléverser une image'}
          </label>
          <p className="mt-2 text-xs text-navy/50">
            {hint ?? 'JPEG, PNG, WebP ou GIF — 5 Mo maximum.'}
          </p>
          {error && (
            <p role="alert" className="mt-1.5 text-xs font-bold text-red-600">
              {error}
            </p>
          )}
        </div>
      </div>

      {/* URL manuelle (repli) */}
      <div className="mt-3">
        <label htmlFor={`${id}-url`} className="mb-1.5 flex items-center gap-1.5 text-[0.7rem] font-black uppercase tracking-[0.14em] text-navy/50">
          <Link2 size={12} aria-hidden /> ou saisir une URL / un chemin
        </label>
        <input
          id={`${id}-url`}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/images/expertise-energie.jpg"
          className="w-full rounded-xl border border-navy/15 px-4 py-2.5 font-mono text-xs focus:border-turquoise focus:outline-none focus:ring-4 focus:ring-turquoise/15"
        />
      </div>
    </div>
  )
}
