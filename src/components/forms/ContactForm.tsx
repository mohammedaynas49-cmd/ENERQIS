import { useEffect, useRef, useState } from 'react'
import { Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'
import { DOMAINES_INTERET } from '../../data/site'

export type FormType = 'contact' | 'devis' | 'formation'

const TITLES: Record<FormType, string> = {
  contact: 'Écrivez-nous',
  devis: 'Demander un devis',
  formation: 'Demander une formation',
}

/**
 * Formulaire fonctionnel (envoi réel vers l'API /api/messages).
 * Protections antispam : champ honeypot + délai minimum de saisie.
 */
export function ContactForm({
  type = 'contact',
  defaultInterest,
  defaultMessage,
  compact = false,
}: {
  type?: FormType
  defaultInterest?: string
  defaultMessage?: string
  compact?: boolean
}) {
  const [form, setForm] = useState({
    prenom: '',
    nom: '',
    organisation: '',
    email: '',
    telephone: '',
    domaine: defaultInterest ?? '',
    objet: type === 'devis' ? 'Demande de devis' : '',
    message: defaultMessage ?? '',
    website: '', // honeypot
  })
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle')
  const [error, setError] = useState('')
  const openedAt = useRef(Date.now())

  useEffect(() => {
    if (defaultInterest) setForm((f) => ({ ...f, domaine: defaultInterest }))
  }, [defaultInterest])
  useEffect(() => {
    if (defaultMessage) setForm((f) => ({ ...f, message: defaultMessage }))
  }, [defaultMessage])

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }))

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    if (form.website) return // honeypot : silencieux
    if (Date.now() - openedAt.current < 2500) {
      setError('Veuillez patienter un instant avant d’envoyer.')
      setStatus('error')
      return
    }
    if (!form.nom.trim() || !form.prenom.trim()) {
      setError('Merci d’indiquer votre nom et prénom.')
      setStatus('error')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError('Adresse e-mail invalide.')
      setStatus('error')
      return
    }
    if (!form.message.trim()) {
      setError('Merci de rédiger votre message.')
      setStatus('error')
      return
    }
    setStatus('sending')
    setError('')
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, type }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Erreur réseau')
      }
      setStatus('ok')
    } catch (err) {
      setStatus('error')
      setError(err instanceof Error ? err.message : 'Impossible d’envoyer le message. Réessayez plus tard.')
    }
  }

  if (status === 'ok') {
    return (
      <div
        role="status"
        className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-vert/30 bg-vert/5 px-8 py-16 text-center"
      >
        <CheckCircle2 size={48} className="text-vert" aria-hidden />
        <h3 className="text-2xl font-black text-navy">Message envoyé !</h3>
        <p className="max-w-md text-navy/70">
          Merci pour votre demande. Un expert ENERQIS vous recontactera sous 48 heures ouvrées à l’adresse
          indiquée.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle')
            openedAt.current = Date.now()
            setForm((f) => ({ ...f, message: '' }))
          }}
          className="text-sm font-black uppercase tracking-wider text-turquoise-dark underline-offset-4 hover:underline"
        >
          Envoyer un autre message
        </button>
      </div>
    )
  }

  const inputCls =
    'w-full rounded-xl border border-navy/15 bg-white px-4 py-3.5 text-sm text-navy placeholder:text-navy/40 transition focus:border-turquoise focus:outline-none focus:ring-4 focus:ring-turquoise/15'
  const labelCls = 'mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-navy/60'

  return (
    <form onSubmit={submit} noValidate className={compact ? 'space-y-4' : 'space-y-5'}>
      <div>
        <h3 className="text-2xl font-black text-navy">{TITLES[type]}</h3>
        <p className="mt-1 text-sm text-navy/60">
          Tous les champs marqués d’un astérisque sont obligatoires. Vos données restent confidentielles.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={`${type}-prenom`} className={labelCls}>
            Prénom *
          </label>
          <input
            id={`${type}-prenom`}
            required
            autoComplete="given-name"
            value={form.prenom}
            onChange={set('prenom')}
            placeholder="Votre prénom"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${type}-nom`} className={labelCls}>
            Nom *
          </label>
          <input
            id={`${type}-nom`}
            required
            autoComplete="family-name"
            value={form.nom}
            onChange={set('nom')}
            placeholder="Votre nom"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${type}-org`} className={labelCls}>
            Organisation
          </label>
          <input
            id={`${type}-org`}
            autoComplete="organization"
            value={form.organisation}
            onChange={set('organisation')}
            placeholder="Entreprise / institution"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${type}-email`} className={labelCls}>
            Adresse e-mail *
          </label>
          <input
            id={`${type}-email`}
            type="email"
            required
            autoComplete="email"
            value={form.email}
            onChange={set('email')}
            placeholder="vous@entreprise.com"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${type}-tel`} className={labelCls}>
            Téléphone
          </label>
          <input
            id={`${type}-tel`}
            type="tel"
            autoComplete="tel"
            value={form.telephone}
            onChange={set('telephone')}
            placeholder="+212 …"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor={`${type}-domaine`} className={labelCls}>
            Domaine d’intérêt
          </label>
          <select id={`${type}-domaine`} value={form.domaine} onChange={set('domaine')} className={inputCls}>
            <option value="">Sélectionnez un domaine…</option>
            {DOMAINES_INTERET.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor={`${type}-objet`} className={labelCls}>
          Objet de la demande
        </label>
        <input
          id={`${type}-objet`}
          value={form.objet}
          onChange={set('objet')}
          placeholder="Ex. : Audit énergétique — site industriel"
          className={inputCls}
        />
      </div>

      <div>
        <label htmlFor={`${type}-message`} className={labelCls}>
          Message *
        </label>
        <textarea
          id={`${type}-message`}
          required
          rows={5}
          value={form.message}
          onChange={set('message')}
          placeholder="Décrivez votre besoin, votre contexte, vos échéances…"
          className={`${inputCls} resize-y`}
        />
      </div>

      {/* Honeypot anti-spam — caché des humains et des robots */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <label htmlFor={`${type}-website`}>Website</label>
        <input
          id={`${type}-website`}
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={set('website')}
        />
      </div>

      {status === 'error' && error && (
        <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden />
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-soleil px-8 py-4 text-sm font-black uppercase tracking-[0.14em] text-navy shadow-soft transition hover:bg-soleil-dark hover:text-white disabled:opacity-60 sm:w-auto"
      >
        {status === 'sending' ? (
          <>
            <Loader2 size={16} className="animate-spin" aria-hidden /> Envoi en cours…
          </>
        ) : (
          <>
            <Send size={16} strokeWidth={2.5} aria-hidden />
            {type === 'devis' ? 'Envoyer ma demande de devis' : 'Envoyer le message'}
          </>
        )}
      </button>
    </form>
  )
}
