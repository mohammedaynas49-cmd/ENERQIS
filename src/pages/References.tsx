import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { X, Filter, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Stagger, StaggerItem, Reveal } from '../components/ui/Reveal'
import { CTABand } from '../components/ui/CTABand'
import { ButtonLink } from '../components/ui/Button'
import { DOMAINES_LABELS } from '../data/references'
import { usePages } from '../components/PagesContext'
import type { Reference } from '../data/types'
import { useTexts } from '../components/TextsContext'

const FILTERS: { key: string; label: string }[] = [
  { key: 'tous', label: 'Toutes les missions' },
  { key: 'energie', label: 'Énergie' },
  { key: 'securite', label: 'Santé & sécurité' },
  { key: 'environnement', label: 'Environnement' },
  { key: 'management', label: 'Management de projet' },
]

function ReferenceModal({ reference, onClose }: { reference: Reference; onClose: () => void }) {
  return (
    <motion.div
      className="fixed inset-0 z-[70] flex items-end justify-center bg-navy/70 p-0 backdrop-blur-sm sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={reference.title}
    >
      <motion.div
        className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-3xl bg-white shadow-lift sm:rounded-3xl"
        initial={{ y: 60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 60, opacity: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-52 sm:h-64">
          <img src={reference.image} alt="" aria-hidden className="h-full w-full object-cover" />
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/30 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer la fiche"
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white text-navy shadow-soft transition hover:bg-mist"
          >
            <X size={20} aria-hidden />
          </button>
          <div className="absolute bottom-5 left-6 right-6">
            <span className="rounded-full bg-soleil px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] text-navy">
              Projet de démonstration
            </span>
            <p className="mt-2 text-xs font-black uppercase tracking-[0.16em] text-turquoise">
              {reference.sector} · {DOMAINES_LABELS[reference.domaine]}
            </p>
            <h2 className="mt-1 text-xl font-black leading-snug text-white sm:text-2xl">{reference.title}</h2>
          </div>
        </div>

        <div className="space-y-6 p-6 sm:p-8">
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.16em] text-turquoise-dark">Nature de la mission</h3>
            <p className="mt-1.5 text-sm font-bold text-navy">{reference.mission}</p>
          </div>
          <div>
            <h3 className="flex items-center gap-2 text-xs font-black uppercase tracking-[0.16em] text-turquoise-dark">
              <AlertTriangle size={14} className="text-soleil" aria-hidden /> Problématique
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-navy/75">{reference.probleme}</p>
          </div>
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.16em] text-turquoise-dark">Solution apportée</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-navy/75">{reference.solution}</p>
          </div>
          <div>
            <h3 className="text-xs font-black uppercase tracking-[0.16em] text-turquoise-dark">Résultats obtenus</h3>
            <ul className="mt-2.5 space-y-2.5">
              {reference.resultats.map((r) => (
                <li key={r} className="flex items-start gap-2.5 text-sm text-navy/75">
                  <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-vert" aria-hidden />
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-wrap gap-3 border-t border-navy/10 pt-5">
            <ButtonLink to="/contact?type=devis" variant="accent" size="sm">
              Discuter d’un projet similaire
            </ButtonLink>
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border-2 border-navy/20 px-6 py-2.5 text-xs font-black uppercase tracking-[0.14em] text-navy transition hover:border-navy"
            >
              Fermer
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

/** Galerie des références & réalisations, avec filtres par domaine. */
export function References() {
  const { texts: T } = useTexts()
  const { references } = usePages()
  const [filter, setFilter] = useState('tous')
  const [selected, setSelected] = useState<Reference | null>(null)

  const list = useMemo(
    () => (filter === 'tous' ? references : references.filter((r) => r.domaine === filter)),
    [filter, references],
  )

  return (
    <>
      <PageHero
        eyebrow="Références & réalisations"
        title={T['page.references.title']}
        description={T['page.references.desc']}
        image="/images/references.jpg"
      />

      <section className="py-20 sm:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <Reveal>
              <span className="eyebrow">Filtrer par domaine</span>
            </Reveal>
            <Reveal delay={0.05}>
              <div className="flex flex-wrap gap-2.5" role="group" aria-label="Filtres des références">
                {FILTERS.map((f) => (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFilter(f.key)}
                    aria-pressed={filter === f.key}
                    className={`inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] transition ${
                      filter === f.key
                        ? 'bg-navy text-white shadow-soft'
                        : 'border border-navy/15 text-navy/70 hover:border-navy hover:text-navy'
                    }`}
                  >
                    <Filter size={13} aria-hidden />
                    {f.label}
                  </button>
                ))}
              </div>
            </Reveal>
          </div>

          <Stagger className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {list.map((r) => (
              <StaggerItem key={r.slug} className="h-full">
                <article className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={r.image}
                      alt=""
                      aria-hidden
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" />
                    <span className="absolute left-4 top-4 rounded-full bg-soleil px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] text-navy">
                      Démonstration
                    </span>
                    <span className="absolute bottom-4 left-4 rounded-full bg-white/95 px-3.5 py-1.5 text-[0.65rem] font-black uppercase tracking-[0.14em] text-navy">
                      {DOMAINES_LABELS[r.domaine]}
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-black uppercase tracking-[0.14em] text-turquoise-dark">{r.sector}</p>
                    <h3 className="mt-2 flex-1 text-base font-black leading-snug">{r.title}</h3>
                    <p className="mt-3 line-clamp-2 text-sm text-navy/60">{r.mission}</p>
                    <button
                      type="button"
                      onClick={() => setSelected(r)}
                      className="mt-5 inline-flex items-center gap-1.5 self-start text-xs font-black uppercase tracking-[0.14em] text-vert-dark underline-offset-4 hover:underline"
                    >
                      Voir la fiche projet <ArrowRight size={14} aria-hidden />
                    </button>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </Stagger>

          {list.length === 0 && (
            <p className="mt-12 rounded-3xl bg-mist p-10 text-center text-navy/60">
              Aucune mission dans ce domaine pour le moment.
            </p>
          )}

          <Reveal className="mt-14 rounded-3xl border border-dashed border-navy/25 bg-mist p-8 text-center">
            <h3 className="text-lg font-black">Vous consultez des projets de démonstration</h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-navy/65">
              Conformément à nos règles éditoriales, aucune référence client n’est publiée sans autorisation
              écrite. Les vraies réalisations d’ENERQIS remplaceront progressivement ces contenus d’exemple.
            </p>
          </Reveal>
        </div>
      </section>

      <AnimatePresence>
        {selected && <ReferenceModal reference={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>

      <CTABand />
    </>
  )
}
