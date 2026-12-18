import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { Article } from '../../data/types'
import { useTexts } from '../TextsContext'
import { Reveal } from './Reveal'

/** Images de repli selon la catégorie (l'article peut aussi définir sa propre image). */
const CATEGORY_IMAGES: Record<string, string> = {
  'Normes ISO': '/images/about.jpg',
  'Énergie': '/images/expertise-energie.jpg',
  'Actualités réglementaires': '/images/references.jpg',
  'Management de projet': '/images/expertise-management.jpg',
  'Sécurité': '/images/expertise-securite.jpg',
  'Études de cas': '/images/services.jpg',
}
const FALLBACK_IMAGE = '/images/hero.jpg'

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

/**
 * Grand carrousel d'actualités — centre de la page d'accueil.
 * • Affiche les articles « sélectionnés » par l'admin (à défaut : les3 plus récents).
 * • Bascule UNIQUEMENT actionnée par l'utilisateur : flèches, pastilles,
 *   clavier (←/→) et balayage tactile — aucun défilement automatique.
 */
export function NewsSlider() {
  const { texts: T } = useTexts()
  const [items, setItems] = useState<Article[]>([])
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const touchX = useRef<number | null>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    let alive = true
    fetch('/api/articles')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { articles: Article[] }) => {
        if (!alive) return
        const all = d.articles
        const selected = all.filter((a) => a.ticker)
        setItems((selected.length ? selected : all).slice(0, 6))
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])

  const go = useCallback(
    (next: number, direction: number) => {
      if (items.length === 0) return
      setDir(direction)
      setIndex(((next % items.length) + items.length) % items.length)
    },
    [items.length],
  )

  if (items.length === 0) return null

  const current = items[index]
  const image = current.image || CATEGORY_IMAGES[current.category] || FALLBACK_IMAGE

  return (
    <section aria-label="Actualités à la une" className="bg-mist pb-16 pt-10 sm:pb-20 sm:pt-12 lg:pb-24 lg:pt-14">
      <div className="container-site">
        {/* En-tête de section */}
        <Reveal className="flex flex-col items-center gap-4 text-center">
          <span className="eyebrow">Actualités & publications</span>
          <h2 className="max-w-3xl text-3xl font-black sm:text-4xl lg:text-[2.75rem]">
            {T['home.news.title']}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-navy/70 sm:text-lg">{T['home.news.desc']}</p>
        </Reveal>

        {/* ===== Grand carrousel ===== */}
        <Reveal delay={0.1} className="mt-10">
          <div
            role="region"
            aria-roledescription="carrousel"
            aria-label="Actualités sélectionnées par la rédaction"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'ArrowLeft') {
                e.preventDefault()
                go(index - 1, -1)
              }
              if (e.key === 'ArrowRight') {
                e.preventDefault()
                go(index + 1, 1)
              }
            }}
            onTouchStart={(e) => {
              touchX.current = e.touches[0].clientX
            }}
            onTouchEnd={(e) => {
              if (touchX.current === null) return
              const dx = e.changedTouches[0].clientX - touchX.current
              if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1), dx < 0 ? 1 : -1)
              touchX.current = null
            }}
            className="relative isolate overflow-hidden rounded-3xl bg-navy shadow-lift ring-1 ring-navy/10"
          >
            {/* Visuel de fond */}
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`img-${current.id}`}
                initial={reduce ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={reduce ? undefined : { opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="absolute inset-0"
                aria-hidden
              >
                <img
                  src={image}
                  alt=""
                  className="h-full w-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/45 sm:to-navy/25" />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/20 to-transparent" />
              </motion.div>
            </AnimatePresence>

            {/* Contenu */}
            <div className="relative z-10 flex min-h-[440px] flex-col justify-end px-6 pb-28 pt-16 sm:min-h-[500px] sm:px-10 sm:pb-32 sm:pt-20 lg:min-h-[560px] lg:px-14 lg:pb-32 lg:pt-24">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`txt-${current.id}`}
                  initial={reduce ? false : { opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -18 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className="max-w-3xl"
                >
                  <div className="flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-[0.14em]">
                    <span className="rounded-full bg-soleil px-3.5 py-1.5 text-navy">{current.category}</span>
                    <span className="flex items-center gap-1.5 text-white/65">
                      <CalendarDays size={14} aria-hidden />
                      {fmtDate(current.date)}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-black leading-[1.15] text-white sm:text-3xl lg:text-[2.6rem]">
                    {current.title}
                  </h3>

                  <p className="mt-4 line-clamp-3 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
                    {current.excerpt}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link
                      to={`/actualites/${current.slug}`}
                      className="inline-flex items-center gap-2 rounded-full bg-soleil px-7 py-3.5 text-xs font-black uppercase tracking-[0.14em] text-navy shadow-soft transition hover:bg-soleil-dark hover:text-white"
                    >
                      Lire l’article <ArrowRight size={15} aria-hidden />
                    </Link>
                    <Link
                      to="/actualites"
                      className="inline-flex items-center gap-2 rounded-full border-2 border-white/50 px-7 py-3.5 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:bg-white hover:text-navy"
                    >
                      Toutes les publications
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* ===== Contrôles — bascule manuelle uniquement ===== */}
            <div className="absolute inset-x-0 bottom-0 z-20 flex flex-wrap items-center justify-between gap-4 px-6 pb-6 sm:px-10 sm:pb-8 lg:px-14">
              {/* Compteur + pastilles */}
              <div className="flex items-center gap-4">
                <p className="text-sm font-black tabular-nums text-white" aria-live="polite">
                  <span className="text-soleil">{String(index + 1).padStart(2, '0')}</span>
                  <span className="text-white/45"> / {String(items.length).padStart(2, '0')}</span>
                </p>
                <div className="flex items-center gap-2" role="tablist" aria-label="Choisir une actualité">
                  {items.map((a, i) => (
                    <button
                      key={a.id}
                      type="button"
                      role="tab"
                      aria-selected={i === index}
                      aria-label={`Actualité ${i + 1} : ${a.title}`}
                      onClick={() => go(i, i > index ? 1 : -1)}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        i === index ? 'w-8 bg-soleil' : 'w-2.5 bg-white/40 hover:bg-white/75'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Flèches */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Actualité précédente"
                  onClick={() => go(index - 1, -1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-white/45 text-white transition hover:bg-white hover:text-navy"
                >
                  <ArrowLeft size={20} strokeWidth={2.5} aria-hidden />
                </button>
                <button
                  type="button"
                  aria-label="Actualité suivante"
                  onClick={() => go(index + 1, 1)}
                  className="flex h-12 w-12 items-center justify-center rounded-full bg-soleil text-navy shadow-soft transition hover:bg-soleil-dark hover:text-white"
                >
                  <ArrowRight size={20} strokeWidth={2.5} aria-hidden />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15} className="mt-8 flex justify-center">
          <Link
            to="/actualites"
            className="text-xs font-black uppercase tracking-[0.16em] text-turquoise-dark underline-offset-4 transition hover:text-navy hover:underline"
          >
            Consulter toutes nos publications →
          </Link>
        </Reveal>
      </div>
    </section>
  )
}
