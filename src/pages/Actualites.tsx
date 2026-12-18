import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarDays, Search, Newspaper } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { CTABand } from '../components/ui/CTABand'
import type { Article } from '../data/types'
import { useTexts } from '../components/TextsContext'

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

/** Espace éditorial : articles techniques, réglementaires, études de cas. */
export function Actualites() {
  const { texts: T } = useTexts()
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('Toutes')
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetch('/api/articles')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { articles: Article[] }) => setArticles(d.articles))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false))
  }, [])

  const categories = useMemo(
    () => ['Toutes', ...Array.from(new Set(articles.map((a) => a.category)))],
    [articles],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return articles.filter(
      (a) =>
        (category === 'Toutes' || a.category === category) &&
        (!q || a.title.toLowerCase().includes(q) || a.excerpt.toLowerCase().includes(q)),
    )
  }, [articles, category, query])

  const [featured, ...rest] = filtered

  return (
    <>
      <PageHero
        eyebrow="Actualités & ressources"
        title={T['page.actualites.title']}
        description={T['page.actualites.desc']}
        image="/images/about.jpg"
      />

      <section className="py-20 sm:py-24">
        <div className="container-site">
          {/* Filtres */}
          <Reveal className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filtrer par catégorie">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  aria-pressed={category === c}
                  className={`rounded-full px-4.5 py-2.5 text-xs font-black uppercase tracking-[0.12em] transition ${
                    category === c
                      ? 'bg-navy text-white shadow-soft'
                      : 'border border-navy/15 text-navy/70 hover:border-navy hover:text-navy'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="flex items-center gap-2 rounded-full border border-navy/15 bg-white px-4 py-2.5 focus-within:border-turquoise md:w-72">
              <Search size={16} className="text-navy/40" aria-hidden />
              <span className="sr-only">Rechercher un article</span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Rechercher…"
                className="w-full bg-transparent text-sm text-navy placeholder:text-navy/40 focus:outline-none"
              />
            </label>
          </Reveal>

          {loading && (
            <p className="mt-16 text-center text-navy/50" role="status">
              Chargement des publications…
            </p>
          )}

          {!loading && filtered.length === 0 && (
            <p className="mt-16 rounded-3xl bg-mist p-12 text-center text-navy/60">
              Aucun article ne correspond à votre recherche.
            </p>
          )}

          {/* Article à la une */}
          {!loading && featured && (
            <Reveal className="mt-12">
              <Link
                to={`/actualites/${featured.slug}`}
                className="group grid overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card transition hover:shadow-lift lg:grid-cols-2"
              >
                <div className="relative min-h-64 overflow-hidden bg-navy">
                  <img
                    src="/images/references.jpg"
                    alt=""
                    aria-hidden
                    className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-5 top-5 rounded-full bg-soleil px-3.5 py-1.5 text-[0.65rem] font-black uppercase tracking-[0.16em] text-navy">
                    À la une
                  </span>
                </div>
                <div className="p-7 sm:p-10">
                  <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-wider">
                    <span className="rounded-full bg-turquoise/10 px-3 py-1 text-turquoise-dark">
                      {featured.category}
                    </span>
                    <span className="flex items-center gap-1.5 text-navy/45">
                      <CalendarDays size={13} aria-hidden /> {fmtDate(featured.date)}
                    </span>
                  </div>
                  <h2 className="mt-4 text-2xl font-black leading-snug transition group-hover:text-vert-dark">
                    {featured.title}
                  </h2>
                  <p className="mt-4 leading-relaxed text-navy/65">{featured.excerpt}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-vert-dark">
                    Lire l’article <ArrowRight size={15} className="transition group-hover:translate-x-1" aria-hidden />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Grille */}
          {rest.length > 0 && (
            <>
              <SectionHeading align="left" eyebrow="Publications" title="Toutes nos publications." className="mt-16" />
              <Stagger className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                {rest.map((a) => (
                  <StaggerItem key={a.id} className="h-full">
                    <Link
                      to={`/actualites/${a.slug}`}
                      className="group flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:shadow-lift"
                    >
                      <div className="flex items-center gap-3 text-xs font-black uppercase tracking-wider">
                        <span className="rounded-full bg-mist px-3 py-1 text-navy/70">{a.category}</span>
                        <span className="flex items-center gap-1 text-navy/45">
                          <CalendarDays size={13} aria-hidden />
                          {fmtDate(a.date)}
                        </span>
                      </div>
                      <h3 className="mt-4 flex-1 text-lg font-black leading-snug transition group-hover:text-vert-dark">
                        {a.title}
                      </h3>
                      <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-navy/60">{a.excerpt}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.14em] text-vert-dark">
                        Lire <ArrowRight size={14} aria-hidden />
                      </span>
                    </Link>
                  </StaggerItem>
                ))}
              </Stagger>
            </>
          )}

          {/* Ressources */}
          <Reveal className="mt-16 rounded-3xl bg-navy p-8 text-white sm:p-10">
            <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-start gap-4">
                <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/10 text-soleil">
                  <Newspaper size={26} aria-hidden />
                </span>
                <div>
                  <h3 className="text-xl font-black">Guides & documents téléchargeables</h3>
                  <p className="mt-2 max-w-xl text-sm text-white/70">
                    Check-lists, fiches pratiques et synthèses normatives : la zone de ressources est prête à
                    accueillir les documents du cabinet (ajout via l’administration).
                  </p>
                </div>
              </div>
              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-white/50 px-6 py-3 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-navy"
              >
                Demander un document
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand />
    </>
  )
}
