import { useCallback, useEffect, useState } from 'react'
import {
  Inbox,
  Newspaper,
  Lock,
  Trash2,
  Pencil,
  Plus,
  LogOut,
  Mail,
  Phone,
  Check,
  X,
  Save,
  Type,
  RotateCcw,
  Layers,
} from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import type { Article } from '../data/types'
import { TEXT_GROUPS } from '../data/texts'
import { useTexts } from '../components/TextsContext'
import { PagesTab } from '../components/admin/PagesTab'
import { ImageField } from '../components/admin/ImageField'
import { adminFetch, storeAdminPassword, clearAdminPassword } from '../lib/api'

const ADMIN_PASSWORD = 'enerqis2026' // ⚠️ démo — à remplacer par une authentification serveur en production

type Msg = {
  id: string
  type: string
  createdAt: string
  read: boolean
  prenom?: string
  nom?: string
  organisation?: string
  email?: string
  telephone?: string
  domaine?: string
  objet?: string
  message?: string
  website?: string
}

const TYPE_LABELS: Record<string, string> = {
  contact: 'Contact',
  devis: 'Devis',
  formation: 'Formation',
  newsletter: 'Newsletter',
}

const EMPTY_ARTICLE = {
  id: '',
  slug: '',
  title: '',
  category: 'Normes ISO',
  date: new Date().toISOString().slice(0, 10),
  excerpt: '',
  content: '',
  ticker: false,
  image: '',
}

function slugify(s: string) {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

/** Interface d'administration : messages reçus + publication d'articles. */
export function Admin() {
  const [authed, setAuthed] = useState(() => sessionStorage.getItem('enerqis_admin') === '1')
  const [password, setPassword] = useState('')
  const [authError, setAuthError] = useState(false)
  const [tab, setTab] = useState<'messages' | 'articles' | 'texts' | 'pages'>('messages')
  const { texts: T, saveAll, resetAll } = useTexts()
  const [textDraft, setTextDraft] = useState<Record<string, string> | null>(null)

  // Initialisation du brouillon dès que l'onglet Textes est ouvert
  useEffect(() => {
    if (tab === 'texts' && !textDraft) setTextDraft({ ...T })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, textDraft])

  const [messages, setMessages] = useState<Msg[]>([])
  const [articles, setArticles] = useState<Article[]>([])
  const [editing, setEditing] = useState<{
    id: string
    slug: string
    title: string
    category: string
    date: string
    excerpt: string
    content: string
    ticker?: boolean
    image?: string
  } | null>(null)
  const [saved, setSaved] = useState('')

  const loadMessages = useCallback(() => {
    adminFetch('/api/messages')
      .then((r) => r.json())
      .then((d: { messages: Msg[] }) => setMessages(d.messages))
      .catch(() => setMessages([]))
  }, [])

  const loadArticles = useCallback(() => {
    adminFetch('/api/articles')
      .then((r) => r.json())
      .then((d: { articles: Article[] }) => setArticles(d.articles))
      .catch(() => setArticles([]))
  }, [])

  useEffect(() => {
    if (authed) {
      loadMessages()
      loadArticles()
    }
  }, [authed, loadMessages, loadArticles])

  if (!authed) {
    return (
      <section className="flex min-h-[70vh] items-center justify-center bg-mist py-20">
        <Reveal className="w-full max-w-md rounded-3xl bg-white p-9 shadow-soft ring-1 ring-navy/10">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-navy text-soleil">
            <Lock size={24} aria-hidden />
          </span>
          <h1 className="mt-6 text-2xl font-black">Administration ENERQIS</h1>
          <p className="mt-2 text-sm text-navy/60">
            Espace réservé à l’équipe du cabinet — gestion des messages et des publications.
          </p>
          <form
            className="mt-7 space-y-4"
            onSubmit={(e) => {
              e.preventDefault()
              if (password === ADMIN_PASSWORD) {
                sessionStorage.setItem('enerqis_admin', '1')
                storeAdminPassword(password)
                setAuthed(true)
              } else setAuthError(true)
            }}
          >
            <label className="block">
              <span className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-navy/60">
                Mot de passe
              </span>
              <input
                type="password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value)
                  setAuthError(false)
                }}
                autoFocus
                className="w-full rounded-xl border border-navy/15 px-4 py-3.5 text-sm focus:border-turquoise focus:outline-none focus:ring-4 focus:ring-turquoise/15"
                placeholder="••••••••"
              />
            </label>
            {authError && (
              <p role="alert" className="text-sm font-bold text-red-600">
                Mot de passe incorrect.
              </p>
            )}
            <button
              type="submit"
              className="w-full rounded-full bg-navy px-6 py-3.5 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-navy-light"
            >
              Se connecter
            </button>
            <p className="text-center text-xs text-navy/45">
              Démo : mot de passe <code className="font-mono font-bold">enerqis2026</code>
            </p>
          </form>
        </Reveal>
      </section>
    )
  }

  async function deleteMessage(id: string) {
    if (!confirm('Supprimer ce message ?')) return
    await adminFetch(`/api/messages/${id}`, { method: 'DELETE' })
    loadMessages()
  }
  async function toggleRead(m: Msg) {
    await adminFetch(`/api/messages/${m.id}`, { method: 'PATCH' })
    loadMessages()
  }
  async function deleteArticle(id: string) {
    if (!confirm('Supprimer cet article ?')) return
    await adminFetch(`/api/articles/${id}`, { method: 'DELETE' })
    loadArticles()
  }
  async function saveArticle(e: React.FormEvent) {
    e.preventDefault()
    if (!editing) return
    const payload = {
      ...editing,
      slug: editing.slug || slugify(editing.title),
      date: editing.date || new Date().toISOString().slice(0, 10),
    }
    const res = editing.id
      ? await adminFetch(`/api/articles/${editing.id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
      : await adminFetch('/api/articles', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        })
    if (res.ok) {
      setEditing(null)
      setSaved('Article enregistré.')
      loadArticles()
      setTimeout(() => setSaved(''), 3000)
    }
  }

  const inputCls =
    'w-full rounded-xl border border-navy/15 px-4 py-3 text-sm focus:border-turquoise focus:outline-none focus:ring-4 focus:ring-turquoise/15'
  const labelCls = 'mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-navy/60'

  return (
    <section className="bg-mist py-14 sm:py-16">
      <div className="container-site max-w-6xl">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="eyebrow">Espace privé</span>
            <h1 className="mt-3 text-3xl font-black">Administration</h1>
          </div>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem('enerqis_admin')
              clearAdminPassword()
              setAuthed(false)
            }}
            className="inline-flex items-center gap-2 rounded-full border-2 border-navy/20 px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-navy transition hover:border-navy"
          >
            <LogOut size={14} aria-hidden /> Déconnexion
          </button>
        </div>

        {/* Onglets */}
        <div className="mt-8 flex gap-2 rounded-full bg-white p-1.5 shadow-card ring-1 ring-navy/10 sm:w-fit">
          {(
            [
              { key: 'messages', label: 'Messages', icon: Inbox },
              { key: 'articles', label: 'Articles', icon: Newspaper },
              { key: 'texts', label: 'Textes', icon: Type },
              { key: 'pages', label: 'Pages', icon: Layers },
            ] as const
          ).map(({ key, label, icon: Icon }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              aria-pressed={tab === key}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full px-6 py-3 text-xs font-black uppercase tracking-[0.12em] transition sm:flex-none ${
                tab === key ? 'bg-navy text-white' : 'text-navy/60 hover:text-navy'
              }`}
            >
              <Icon size={15} aria-hidden /> {label}
              {key === 'messages' && messages.filter((m) => !m.read).length > 0 && (
                <span className="rounded-full bg-soleil px-2 py-0.5 text-[0.65rem] text-navy">
                  {messages.filter((m) => !m.read).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {saved && (
          <p role="status" className="mt-6 rounded-xl bg-vert/10 px-5 py-3 text-sm font-bold text-vert-dark">
            {saved}
          </p>
        )}

        {/* ---- MESSAGES ---- */}
        {tab === 'messages' && (
          <div className="mt-8 space-y-4">
            {messages.length === 0 && (
              <p className="rounded-3xl bg-white p-10 text-center text-navy/55 shadow-card">
                Aucun message pour le moment. Les envois des formulaires du site apparaîtront ici.
              </p>
            )}
            {messages.map((m) => (
              <article
                key={m.id}
                className={`rounded-2xl bg-white p-6 shadow-card ring-1 transition ${
                  m.read ? 'ring-navy/5' : 'ring-soleil/60'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className={`rounded-full px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] ${
                        m.type === 'devis'
                          ? 'bg-soleil/15 text-soleil-dark'
                          : m.type === 'formation'
                            ? 'bg-vert/10 text-vert-dark'
                            : m.type === 'newsletter'
                              ? 'bg-turquoise/10 text-turquoise-dark'
                              : 'bg-navy/10 text-navy'
                      }`}
                    >
                      {TYPE_LABELS[m.type] ?? m.type}
                    </span>
                    <span className="text-sm font-black text-navy">
                      {m.prenom} {m.nom}
                    </span>
                    {m.organisation && <span className="text-sm text-navy/55">· {m.organisation}</span>}
                    <span className="text-xs text-navy/45">
                      {new Date(m.createdAt).toLocaleString('fr-FR')}
                    </span>
                    {!m.read && <span className="h-2 w-2 rounded-full bg-soleil" aria-label="Non lu" />}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => toggleRead(m)}
                      className="rounded-full bg-mist p-2.5 text-navy/60 transition hover:bg-navy hover:text-white"
                      aria-label={m.read ? 'Marquer comme non lu' : 'Marquer comme lu'}
                    >
                      <Check size={15} aria-hidden />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMessage(m.id)}
                      className="rounded-full bg-mist p-2.5 text-navy/60 transition hover:bg-red-600 hover:text-white"
                      aria-label="Supprimer"
                    >
                      <Trash2 size={15} aria-hidden />
                    </button>
                  </div>
                </div>

                <div className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                  {m.email && (
                    <a href={`mailto:${m.email}`} className="flex items-center gap-2 text-navy/75 hover:text-vert-dark">
                      <Mail size={14} aria-hidden /> {m.email}
                    </a>
                  )}
                  {m.telephone && (
                    <a href={`tel:${m.telephone}`} className="flex items-center gap-2 text-navy/75 hover:text-vert-dark">
                      <Phone size={14} aria-hidden /> {m.telephone}
                    </a>
                  )}
                  {m.domaine && <p className="text-navy/70">Domaine : {m.domaine}</p>}
                  {m.objet && <p className="text-navy/70">Objet : {m.objet}</p>}
                </div>
                {m.message && (
                  <p className="mt-3 whitespace-pre-line rounded-xl bg-mist px-4 py-3 text-sm text-navy/75">
                    {m.message}
                  </p>
                )}
              </article>
            ))}
          </div>
        )}

        {/* ---- ARTICLES ---- */}
        {tab === 'articles' && (
          <div className="mt-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-navy/60">
                {articles.length} publication{articles.length > 1 ? 's' : ''} — modifiables et supprimables.
              </p>
              <button
                type="button"
                onClick={() => setEditing({ ...EMPTY_ARTICLE })}
                className="inline-flex items-center gap-2 rounded-full bg-soleil px-6 py-3 text-xs font-black uppercase tracking-[0.12em] text-navy transition hover:bg-soleil-dark hover:text-white"
              >
                <Plus size={15} aria-hidden /> Nouvel article
              </button>
            </div>

            {/* Formulaire édition */}
            {editing && (
              <form onSubmit={saveArticle} className="mt-6 space-y-5 rounded-3xl bg-white p-7 shadow-soft ring-1 ring-navy/10">
                <div className="flex items-center justify-between">
                  <h2 className="text-lg font-black">{editing.id ? 'Modifier l’article' : 'Nouvel article'}</h2>
                  <button
                    type="button"
                    onClick={() => setEditing(null)}
                    aria-label="Annuler"
                    className="rounded-full bg-mist p-2.5 text-navy/60 hover:text-navy"
                  >
                    <X size={16} aria-hidden />
                  </button>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label htmlFor="a-title" className={labelCls}>
                      Titre *
                    </label>
                    <input
                      id="a-title"
                      required
                      value={editing.title}
                      onChange={(e) =>
                        setEditing((a) =>
                          a
                            ? {
                                ...a,
                                title: e.target.value,
                                slug: a.id ? a.slug : slugify(e.target.value),
                              }
                            : a,
                        )
                      }
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="a-slug" className={labelCls}>
                      Slug (URL)
                    </label>
                    <input
                      id="a-slug"
                      value={editing.slug}
                      onChange={(e) => setEditing((a) => (a ? { ...a, slug: e.target.value } : a))}
                      className={`${inputCls} font-mono text-xs`}
                      placeholder="genere-depuis-le-titre"
                    />
                  </div>
                  <div>
                    <label htmlFor="a-cat" className={labelCls}>
                      Catégorie
                    </label>
                    <select
                      id="a-cat"
                      value={editing.category}
                      onChange={(e) => setEditing((a) => (a ? { ...a, category: e.target.value } : a))}
                      className={inputCls}
                    >
                      {['Normes ISO', 'Énergie', 'Actualités réglementaires', 'Management de projet', 'Sécurité', 'Études de cas'].map(
                        (c) => (
                          <option key={c}>{c}</option>
                        ),
                      )}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="a-date" className={labelCls}>
                      Date de publication
                    </label>
                    <input
                      id="a-date"
                      type="date"
                      value={editing.date}
                      onChange={(e) => setEditing((a) => (a ? { ...a, date: e.target.value } : a))}
                      className={inputCls}
                    />
                  </div>
                </div>

                <ImageField
                  id="a-image"
                  label="Image de l’article (repli selon la catégorie si vide)"
                  value={editing.image ?? ''}
                  onChange={(v) => setEditing((a) => (a ? { ...a, image: v } : a))}
                />

                <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-mist px-4 py-3.5 text-sm font-bold text-navy">
                  <input
                    type="checkbox"
                    checked={editing.ticker ?? false}
                    onChange={(e) => setEditing((a) => (a ? { ...a, ticker: e.target.checked } : a))}
                    className="h-4.5 w-4.5 accent-[#F2A541]"
                  />
                  Afficher dans le carrousel d’actualités de la page d’accueil
                </label>

                <div>
                  <label htmlFor="a-ex" className={labelCls}>
                    Extrait (résumé affiché en liste)
                  </label>
                  <textarea
                    id="a-ex"
                    rows={2}
                    value={editing.excerpt}
                    onChange={(e) => setEditing((a) => (a ? { ...a, excerpt: e.target.value } : a))}
                    className={inputCls}
                  />
                </div>

                <div>
                  <label htmlFor="a-content" className={labelCls}>
                    Contenu (paragraphes séparés par une ligne vide — listes « 1. » ou « • »)
                  </label>
                  <textarea
                    id="a-content"
                    rows={8}
                    value={editing.content}
                    onChange={(e) => setEditing((a) => (a ? { ...a, content: e.target.value } : a))}
                    className={`${inputCls} font-mono text-xs leading-relaxed`}
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3.5 text-xs font-black uppercase tracking-[0.12em] text-white transition hover:bg-navy-light"
                >
                  <Save size={15} aria-hidden /> Enregistrer
                </button>
              </form>
            )}

            {/* Liste */}
            <div className="mt-6 space-y-4">
              {articles.map((a) => (
                <article key={a.id} className="rounded-2xl bg-white p-6 shadow-card ring-1 ring-navy/5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-wider">
                        <span className="rounded-full bg-turquoise/10 px-3 py-1 text-turquoise-dark">{a.category}</span>
                        <span className="text-navy/45">{new Date(a.date).toLocaleDateString('fr-FR')}</span>
                        <span className="font-mono text-navy/35">/{a.slug}</span>
                      </div>
                      <h3 className="mt-2.5 text-base font-black">{a.title}</h3>
                      <p className="mt-1.5 line-clamp-2 text-sm text-navy/60">{a.excerpt}</p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          await adminFetch(`/api/articles/${a.id}`, {
                            method: 'PUT',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify({ ...a, ticker: !a.ticker }),
                          })
                          loadArticles()
                        }}
                        aria-pressed={!!a.ticker}
                        title={a.ticker ? 'Retirer du carrousel d’actualités' : 'Afficher dans le carrousel d’actualités'}
                        className={`rounded-full p-2.5 transition ${
                          a.ticker
                            ? 'bg-soleil text-navy hover:bg-soleil-dark'
                            : 'bg-mist text-navy/50 hover:bg-navy hover:text-white'
                        }`}
                      >
                        <Newspaper size={15} aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditing({ ...a })}
                        className="rounded-full bg-mist p-2.5 text-navy/60 transition hover:bg-navy hover:text-white"
                        aria-label={`Modifier ${a.title}`}
                      >
                        <Pencil size={15} aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteArticle(a.id)}
                        className="rounded-full bg-mist p-2.5 text-navy/60 transition hover:bg-red-600 hover:text-white"
                        aria-label={`Supprimer ${a.title}`}
                      >
                        <Trash2 size={15} aria-hidden />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* ---- PAGES (contenu éditable) ---- */}
        {tab === 'pages' && <PagesTab notify={(m) => { setSaved(m); setTimeout(() => setSaved(''), 4000) }} />}

        {/* ---- TEXTES DU SITE ---- */}
        {tab === 'texts' && textDraft && (
          <div className="mt-8 space-y-6">
            <div className="rounded-3xl bg-white p-7 shadow-soft ring-1 ring-navy/10">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <h2 className="text-lg font-black">Textes du site</h2>
                  <p className="mt-1.5 max-w-2xl text-sm text-navy/60">
                    Modifiez les titres, paragraphes et appels à l'action principaux — les changements s'affichent
                    immédiatement sur tout le site. Dans les titres, colorez des mots avec{' '}
                    <code className="rounded bg-mist px-1.5 py-0.5 text-xs">{'{vert}…{/vert}'}</code>,{' '}
                    <code className="rounded bg-mist px-1.5 py-0.5 text-xs">{'{soleil}…{/soleil}'}</code> ou{' '}
                    <code className="rounded bg-mist px-1.5 py-0.5 text-xs">{'{turquoise}…{/turquoise}'}</code>.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={async () => {
                      const done = await saveAll(textDraft)
                      setSaved(done ? 'Textes enregistrés — le site est à jour.' : 'Erreur : enregistrement impossible.')
                      setTimeout(() => setSaved(''), 4000)
                    }}
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-black uppercase tracking-[0.12em] text-white transition hover:bg-navy-light"
                  >
                    <Save size={15} aria-hidden /> Enregistrer les textes
                  </button>
                  <button
                    type="button"
                    onClick={async () => {
                      if (!confirm('Réinitialiser TOUS les textes du site aux valeurs d’origine ?')) return
                      const done = await resetAll()
                      if (done) {
                        setTextDraft(null)
                        setSaved('Textes réinitialisés aux valeurs d’origine.')
                        setTimeout(() => setSaved(''), 4000)
                      }
                    }}
                    className="inline-flex items-center gap-2 rounded-full border-2 border-navy/20 px-6 py-3 text-xs font-black uppercase tracking-[0.12em] text-navy transition hover:border-navy"
                  >
                    <RotateCcw size={15} aria-hidden /> Tout réinitialiser
                  </button>
                </div>
              </div>

              <div className="mt-8 space-y-8">
                {TEXT_GROUPS.map((group) => (
                  <fieldset key={group.group} className="space-y-4 rounded-2xl bg-mist/70 p-5 ring-1 ring-navy/5">
                    <legend className="rounded-full bg-navy px-4 py-1.5 text-[0.7rem] font-black uppercase tracking-[0.14em] text-white">
                      {group.group}
                    </legend>
                    <div className="grid gap-5 sm:grid-cols-2">
                      {group.fields.map((f) => (
                        <div key={f.key} className={f.multiline ? 'sm:col-span-2' : ''}>
                          <label
                            htmlFor={`text-${f.key}`}
                            className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-navy/60"
                          >
                            {f.label}
                          </label>
                          {f.multiline ? (
                            <textarea
                              id={`text-${f.key}`}
                              rows={3}
                              value={textDraft[f.key] ?? T[f.key] ?? ''}
                              lang={f.lang}
                              onChange={(e) => setTextDraft((d) => (d ? { ...d, [f.key]: e.target.value } : d))}
                              className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy focus:border-turquoise focus:outline-none focus:ring-4 focus:ring-turquoise/15"
                            />
                          ) : (
                            <input
                              id={`text-${f.key}`}
                              type="text"
                              value={textDraft[f.key] ?? T[f.key] ?? ''}
                              lang={f.lang}
                              onChange={(e) => setTextDraft((d) => (d ? { ...d, [f.key]: e.target.value } : d))}
                              className="w-full rounded-xl border border-navy/15 bg-white px-4 py-3 text-sm text-navy focus:border-turquoise focus:outline-none focus:ring-4 focus:ring-turquoise/15"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  </fieldset>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
