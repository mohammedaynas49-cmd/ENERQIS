import { useState } from 'react'
import {
  AlertTriangle,
  BadgeCheck,
  Briefcase,
  GraduationCap,
  Layers,
  Pencil,
  Plus,
  RotateCcw,
  Save,
  Trash2,
  X,
} from 'lucide-react'
import { usePages, PAGE_LABELS, type PageKey } from '../PagesContext'
import { DOMAINES_LABELS } from '../../data/references'
import { ImageField } from './ImageField'

/* eslint-disable @typescript-eslint/no-explicit-any */
type Draft = Record<string, any>

const inputCls =
  'w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm focus:border-turquoise focus:outline-none focus:ring-4 focus:ring-turquoise/15'
const labelCls = 'mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-navy/60'

const ICONS: Record<PageKey, typeof Layers> = {
  expertises: Layers,
  services: Briefcase,
  formations: GraduationCap,
  references: BadgeCheck,
}

const SERVICE_ICONS = ['compass', 'search', 'badge', 'graduation', 'wrench', 'folder', 'users']
const FORMATION_CATEGORIES = ['ISO', 'QHSE', 'Management', 'Énergie', 'Environnement']

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

const EMPTY: Record<PageKey, () => Draft> = {
  expertises: () => ({
    slug: '',
    title: '',
    navTitle: '',
    tagline: '',
    image: '',
    intro: '',
    enjeux: [],
    prestations: [],
    methodologie: [],
    referentiels: [],
    benefices: [],
  }),
  services: () => ({ slug: '', title: '', description: '', livrables: [], icon: 'compass' }),
  formations: () => ({
    slug: '',
    title: '',
    category: 'ISO',
    duration: '',
    format: '',
    summary: '',
    objectifs: [],
    publicCible: [],
    programme: [],
  }),
  references: () => ({
    slug: '',
    title: '',
    sector: '',
    domaine: 'energie',
    image: '',
    mission: '',
    probleme: '',
    solution: '',
    resultats: [],
    demo: true,
  }),
}

/** Titre résumé d'un élément de liste, quel que soit le type. */
function itemLabel(key: PageKey, it: Draft): string {
  if (key === 'expertises') return it.navTitle || it.title || '(sans titre)'
  return it.title || '(sans titre)'
}
function itemSub(key: PageKey, it: Draft): string {
  if (key === 'expertises') return it.title
  if (key === 'services') return `${(it.livrables ?? []).length} livrables`
  if (key === 'formations') return `${it.category} · ${it.duration}`
  return `${DOMAINES_LABELS[it.domaine] ?? it.domaine} · ${it.sector}`
}

interface Props {
  notify: (msg: string) => void
}

/** Onglet « Pages » : édition des expertises, services, formations et références. */
export function PagesTab({ notify }: Props) {
  const { expertises, services, formations, references, overridden, saveCollection, resetCollection } = usePages()
  const [key, setKey] = useState<PageKey>('expertises')
  const [editingIndex, setEditingIndex] = useState<number | null>(null) // -1 = nouvel élément
  const [draft, setDraft] = useState<Draft | null>(null)
  const [busy, setBusy] = useState(false)

  const lists: Record<PageKey, Draft[]> = { expertises, services, formations, references }
  const list = lists[key]

  function openEdit(index: number) {
    const item = list[index]
    setEditingIndex(index)
    setDraft(JSON.parse(JSON.stringify(item)) as Draft)
  }
  function openNew() {
    setEditingIndex(-1)
    setDraft(EMPTY[key]())
  }
  function closeEdit() {
    setEditingIndex(null)
    setDraft(null)
  }

  async function saveList(next: Draft[], message: string) {
    setBusy(true)
    const ok = await saveCollection(key, next)
    setBusy(false)
    notify(ok ? message : 'Erreur : enregistrement impossible.')
    return ok
  }

  async function saveDraft(e: React.FormEvent) {
    e.preventDefault()
    if (!draft) return
    const d = { ...draft }
    if (!String(d.title || '').trim()) {
      notify('Erreur : le titre est requis.')
      return
    }
    d.slug = String(d.slug || '').trim() || slugify(String(d.title))
    // Nettoyage des listes de lignes vides
    for (const k of Object.keys(d)) {
      if (Array.isArray(d[k]) && d[k].length && typeof d[k][0] === 'string') {
        d[k] = (d[k] as string[]).map((s) => s.trim()).filter(Boolean)
      }
    }
    const next = [...list]
    if (editingIndex === -1) next.unshift(d)
    else if (editingIndex !== null) next[editingIndex] = d
    const ok = await saveList(next, editingIndex === -1 ? 'Élément ajouté.' : 'Modifications enregistrées.')
    if (ok) closeEdit()
  }

  async function removeItem(index: number) {
    if (!confirm(`Supprimer « ${itemLabel(key, list[index])} » ?`)) return
    const next = list.filter((_, i) => i !== index)
    await saveList(next, 'Élément supprimé.')
    if (editingIndex === index) closeEdit()
  }

  async function reset() {
    if (!confirm(`Réinitialiser TOUT le contenu « ${PAGE_LABELS[key]} » aux valeurs d’origine ?`)) return
    const ok = await resetCollection(key)
    notify(ok ? `${PAGE_LABELS[key]} : contenu d’origine restauré.` : 'Erreur : réinitialisation impossible.')
    closeEdit()
  }

  const set = (k: string, v: unknown) => setDraft((d) => (d ? { ...d, [k]: v } : d))
  const setLines = (k: string, text: string) => set(k, text.split('\n'))

  return (
    <div className="mt-8 space-y-6">
      <div className="rounded-3xl bg-white p-7 shadow-soft ring-1 ring-navy/10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-black">Contenu des pages</h2>
            <p className="mt-1.5 max-w-2xl text-sm text-navy/60">
              Modifiez les expertises, services, formations et références affichés sur le site — sans
              toucher au code. Chaque enregistrement remplace le contenu d’origine de la section ; «
              Réinitialiser » le restaure.
            </p>
          </div>
          <button
            type="button"
            onClick={reset}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-full border-2 border-navy/20 px-6 py-3 text-xs font-black uppercase tracking-[0.12em] text-navy transition hover:border-navy disabled:opacity-50"
          >
            <RotateCcw size={15} aria-hidden /> Réinitialiser
          </button>
        </div>

        {/* Sous-onglets de section */}
        <div className="mt-7 flex flex-wrap gap-2">
          {(Object.keys(PAGE_LABELS) as PageKey[]).map((k) => {
            const Icon = ICONS[k]
            return (
              <button
                key={k}
                type="button"
                onClick={() => {
                  setKey(k)
                  closeEdit()
                }}
                aria-pressed={key === k}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] transition ${
                  key === k ? 'bg-navy text-white' : 'bg-mist text-navy/60 hover:text-navy'
                }`}
              >
                <Icon size={14} aria-hidden /> {PAGE_LABELS[k]}
                {overridden[k] && (
                  <span
                    className={`rounded-full px-2 py-0.5 text-[0.6rem] ${key === k ? 'bg-soleil text-navy' : 'bg-vert/15 text-vert-dark'}`}
                  >
                    modifié
                  </span>
                )}
              </button>
            )
          })}
        </div>

        {/* Barre d'actions */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-navy/60">
            {list.length} élément{list.length > 1 ? 's' : ''} dans « {PAGE_LABELS[key]} ».
          </p>
          <button
            type="button"
            onClick={openNew}
            disabled={editingIndex !== null}
            className="inline-flex items-center gap-2 rounded-full bg-soleil px-6 py-3 text-xs font-black uppercase tracking-[0.12em] text-navy transition hover:bg-soleil-dark hover:text-white disabled:opacity-50"
          >
            <Plus size={15} aria-hidden /> Nouvel élément
          </button>
        </div>

        {/* Formulaire d'édition */}
        {draft && (
          <form onSubmit={saveDraft} className="mt-6 space-y-5 rounded-3xl bg-mist/60 p-7 ring-1 ring-navy/10">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black">
                {editingIndex === -1 ? `Nouvel élément — ${PAGE_LABELS[key]}` : `Modifier — ${itemLabel(key, draft)}`}
              </h3>
              <button
                type="button"
                onClick={closeEdit}
                aria-label="Annuler"
                className="rounded-full bg-white p-2.5 text-navy/60 ring-1 ring-navy/10 hover:text-navy"
              >
                <X size={16} aria-hidden />
              </button>
            </div>

            {key === 'expertises' && <ExpertiseFields draft={draft} set={set} setLines={setLines} inputCls={inputCls} labelCls={labelCls} />}
            {key === 'services' && <ServiceFields draft={draft} set={set} setLines={setLines} inputCls={inputCls} labelCls={labelCls} />}
            {key === 'formations' && <FormationFields draft={draft} set={set} setLines={setLines} inputCls={inputCls} labelCls={labelCls} />}
            {key === 'references' && <ReferenceFields draft={draft} set={set} setLines={setLines} inputCls={inputCls} labelCls={labelCls} />}

            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-white transition hover:bg-navy-light disabled:opacity-50"
            >
              <Save size={15} aria-hidden /> Enregistrer
            </button>
          </form>
        )}

        {/* Liste */}
        <div className="mt-6 space-y-3">
          {list.map((it, i) => (
            <article
              key={`${it.slug}-${i}`}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-mist/50 p-5 ring-1 ring-navy/5"
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="truncate text-sm font-black">{itemLabel(key, it)}</h3>
                  {key === 'references' && it.demo && (
                    <span className="rounded-full bg-soleil/20 px-2.5 py-0.5 text-[0.6rem] font-black uppercase tracking-wider text-soleil-dark">
                      Démonstration
                    </span>
                  )}
                </div>
                <p className="mt-0.5 truncate text-xs text-navy/55">{itemSub(key, it)}</p>
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => openEdit(i)}
                  aria-label={`Modifier ${itemLabel(key, it)}`}
                  className="rounded-full bg-white p-2.5 text-navy/60 ring-1 ring-navy/10 transition hover:bg-navy hover:text-white"
                >
                  <Pencil size={15} aria-hidden />
                </button>
                <button
                  type="button"
                  onClick={() => removeItem(i)}
                  aria-label={`Supprimer ${itemLabel(key, it)}`}
                  className="rounded-full bg-white p-2.5 text-navy/60 ring-1 ring-navy/10 transition hover:bg-red-600 hover:text-white"
                >
                  <Trash2 size={15} aria-hidden />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ===================== Formulaires par type ===================== */

interface FieldsProps {
  draft: Draft
  set: (k: string, v: unknown) => void
  setLines: (k: string, text: string) => void
  inputCls: string
  labelCls: string
}

function Lines({ id, label, value, onChange, rows = 4 }: { id: string; label: string; value: string[]; onChange: (t: string) => void; rows?: number }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-navy/60">
        {label} <span className="normal-case text-navy/40">(une ligne par élément)</span>
      </label>
      <textarea
        id={id}
        rows={rows}
        value={(value ?? []).join('\n')}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm focus:border-turquoise focus:outline-none focus:ring-4 focus:ring-turquoise/15"
      />
    </div>
  )
}

function ObjLines({
  id,
  label,
  value,
  onChange,
  titlePlaceholder = 'Titre',
  descPlaceholder = 'Description',
}: {
  id: string
  label: string
  value: { title: string; description: string }[]
  onChange: (v: { title: string; description: string }[]) => void
  titlePlaceholder?: string
  descPlaceholder?: string
}) {
  const items = value ?? []
  const update = (i: number, patch: Partial<{ title: string; description: string }>) =>
    onChange(items.map((it, idx) => (idx === i ? { ...it, ...patch } : it)))
  return (
    <fieldset className="space-y-3 rounded-xl bg-white/70 p-4 ring-1 ring-navy/5">
      <legend className="px-1 text-xs font-black uppercase tracking-[0.14em] text-navy/60">{label}</legend>
      {items.map((it, i) => (
        <div key={i} className="space-y-2 rounded-lg bg-mist/60 p-3">
          <div className="flex items-center gap-2">
            <input
              value={it.title ?? ''}
              onChange={(e) => update(i, { title: e.target.value })}
              placeholder={titlePlaceholder}
              aria-label={`${label} ${i + 1} — titre`}
              className="flex-1 rounded-lg border border-navy/15 px-3 py-2 text-sm focus:border-turquoise focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, idx) => idx !== i))}
              aria-label={`Retirer la ligne ${i + 1}`}
              className="rounded-full p-2 text-navy/45 transition hover:bg-red-600 hover:text-white"
            >
              <Trash2 size={14} aria-hidden />
            </button>
          </div>
          <textarea
            rows={2}
            value={it.description ?? ''}
            onChange={(e) => update(i, { description: e.target.value })}
            placeholder={descPlaceholder}
            aria-label={`${label} ${i + 1} — description`}
            className="w-full rounded-lg border border-navy/15 px-3 py-2 text-sm focus:border-turquoise focus:outline-none"
          />
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange([...items, { title: '', description: '' }])}
        className="inline-flex items-center gap-1.5 rounded-full bg-turquoise/10 px-4 py-2 text-xs font-black uppercase tracking-wider text-turquoise-dark transition hover:bg-turquoise hover:text-white"
      >
        <Plus size={13} aria-hidden /> Ajouter une ligne
      </button>
    </fieldset>
  )
}

function ExpertiseFields({ draft, set, setLines, labelCls }: FieldsProps) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="e-title" className={labelCls}>Titre complet *</label>
          <input id="e-title" required value={draft.title} onChange={(e) => set('title', e.target.value)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="e-nav" className={labelCls}>Titre court (menu)</label>
          <input id="e-nav" value={draft.navTitle} onChange={(e) => set('navTitle', e.target.value)} className={inputCls} placeholder="Énergie" />
        </div>
        <div>
          <label htmlFor="e-slug" className={labelCls}>Slug (URL)</label>
          <input id="e-slug" value={draft.slug} onChange={(e) => set('slug', e.target.value)} className={`${inputCls} font-mono text-xs`} placeholder="generé-depuis-le-titre" />
        </div>
        <div>
          <label htmlFor="e-tag" className={labelCls}>Accroche</label>
          <input id="e-tag" value={draft.tagline} onChange={(e) => set('tagline', e.target.value)} className={inputCls} />
        </div>
      </div>
      <ImageField id="e-image" label="Image de la page" value={draft.image ?? ''} onChange={(v) => set('image', v)} />
      <div>
        <label htmlFor="e-intro" className={labelCls}>Introduction</label>
        <textarea id="e-intro" rows={4} value={draft.intro} onChange={(e) => set('intro', e.target.value)} className={inputCls} />
      </div>
      <Lines id="e-enjeux" label="Enjeux" value={draft.enjeux} onChange={(t) => setLines('enjeux', t)} />
      <ObjLines id="e-presta" label="Prestations" value={draft.prestations} onChange={(v) => set('prestations', v)} />
      <ObjLines id="e-methodo" label="Méthodologie" value={draft.methodologie} onChange={(v) => set('methodologie', v)} />
      <Lines id="e-ref" label="Référentiels cités" value={draft.referentiels} onChange={(t) => setLines('referentiels', t)} rows={3} />
      <Lines id="e-benef" label="Bénéfices" value={draft.benefices} onChange={(t) => setLines('benefices', t)} rows={3} />
    </div>
  )
}

function ServiceFields({ draft, set, setLines, inputCls, labelCls }: FieldsProps) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="s-title" className={labelCls}>Titre *</label>
          <input id="s-title" required value={draft.title} onChange={(e) => set('title', e.target.value)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="s-slug" className={labelCls}>Slug (URL)</label>
          <input id="s-slug" value={draft.slug} onChange={(e) => set('slug', e.target.value)} className={`${inputCls} font-mono text-xs`} />
        </div>
        <div>
          <label htmlFor="s-icon" className={labelCls}>Icône</label>
          <select id="s-icon" value={draft.icon} onChange={(e) => set('icon', e.target.value)} className={inputCls}>
            {SERVICE_ICONS.map((i) => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="s-desc" className={labelCls}>Description</label>
        <textarea id="s-desc" rows={4} value={draft.description} onChange={(e) => set('description', e.target.value)} className={inputCls} />
      </div>
      <Lines id="s-livr" label="Livrables" value={draft.livrables} onChange={(t) => setLines('livrables', t)} />
    </div>
  )
}

function FormationFields({ draft, set, setLines, inputCls, labelCls }: FieldsProps) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="f-title" className={labelCls}>Titre *</label>
          <input id="f-title" required value={draft.title} onChange={(e) => set('title', e.target.value)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="f-slug" className={labelCls}>Slug (URL)</label>
          <input id="f-slug" value={draft.slug} onChange={(e) => set('slug', e.target.value)} className={`${inputCls} font-mono text-xs`} />
        </div>
        <div>
          <label htmlFor="f-cat" className={labelCls}>Catégorie</label>
          <select id="f-cat" value={draft.category} onChange={(e) => set('category', e.target.value)} className={inputCls}>
            {FORMATION_CATEGORIES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="f-dur" className={labelCls}>Durée</label>
          <input id="f-dur" value={draft.duration} onChange={(e) => set('duration', e.target.value)} className={inputCls} placeholder="2 jours" />
        </div>
        <div>
          <label htmlFor="f-fmt" className={labelCls}>Format</label>
          <input id="f-fmt" value={draft.format} onChange={(e) => set('format', e.target.value)} className={inputCls} placeholder="Présentiel / intra-entreprise" />
        </div>
      </div>
      <div>
        <label htmlFor="f-sum" className={labelCls}>Résumé</label>
        <textarea id="f-sum" rows={3} value={draft.summary} onChange={(e) => set('summary', e.target.value)} className={inputCls} />
      </div>
      <Lines id="f-obj" label="Objectifs" value={draft.objectifs} onChange={(t) => setLines('objectifs', t)} />
      <Lines id="f-pub" label="Public cible" value={draft.publicCible} onChange={(t) => setLines('publicCible', t)} />
      <Lines id="f-prog" label="Programme" value={draft.programme} onChange={(t) => setLines('programme', t)} rows={6} />
    </div>
  )
}

function ReferenceFields({ draft, set, setLines, inputCls, labelCls }: FieldsProps) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="r-title" className={labelCls}>Titre de la mission *</label>
          <input id="r-title" required value={draft.title} onChange={(e) => set('title', e.target.value)} className={inputCls} />
        </div>
        <div>
          <label htmlFor="r-slug" className={labelCls}>Slug (URL)</label>
          <input id="r-slug" value={draft.slug} onChange={(e) => set('slug', e.target.value)} className={`${inputCls} font-mono text-xs`} />
        </div>
        <div>
          <label htmlFor="r-sector" className={labelCls}>Secteur</label>
          <input id="r-sector" value={draft.sector} onChange={(e) => set('sector', e.target.value)} className={inputCls} placeholder="Industrie agroalimentaire" />
        </div>
        <div>
          <label htmlFor="r-dom" className={labelCls}>Domaine</label>
          <select id="r-dom" value={draft.domaine} onChange={(e) => set('domaine', e.target.value)} className={inputCls}>
            {Object.entries(DOMAINES_LABELS).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="r-mission" className={labelCls}>Mission</label>
          <input id="r-mission" value={draft.mission} onChange={(e) => set('mission', e.target.value)} className={inputCls} />
        </div>
      </div>
      <ImageField id="r-image" label="Image" value={draft.image ?? ''} onChange={(v) => set('image', v)} />
      <div>
        <label htmlFor="r-prob" className={labelCls}>Problématique</label>
        <textarea id="r-prob" rows={3} value={draft.probleme} onChange={(e) => set('probleme', e.target.value)} className={inputCls} />
      </div>
      <div>
        <label htmlFor="r-sol" className={labelCls}>Solution apportée</label>
        <textarea id="r-sol" rows={3} value={draft.solution} onChange={(e) => set('solution', e.target.value)} className={inputCls} />
      </div>
      <Lines id="r-res" label="Résultats" value={draft.resultats} onChange={(t) => setLines('resultats', t)} />
      <label className="flex cursor-pointer items-start gap-3 rounded-xl bg-soleil/10 px-4 py-3.5 text-sm font-bold text-navy ring-1 ring-soleil/30">
        <input
          type="checkbox"
          checked={Boolean(draft.demo)}
          onChange={(e) => set('demo', e.target.checked)}
          className="mt-0.5 h-4.5 w-4.5 accent-[#F2A541]"
        />
        <span className="flex items-start gap-2">
          <AlertTriangle size={15} className="mt-0.5 shrink-0 text-soleil-dark" aria-hidden />
          Projet de démonstration (badge affiché). Décochez uniquement pour une référence réelle
          autorisée par le cabinet.
        </span>
      </label>
    </div>
  )
}
