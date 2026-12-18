import { Link } from 'react-router-dom'
import { ArrowRight, Zap, ShieldCheck, Leaf, FolderKanban } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Stagger, StaggerItem } from '../components/ui/Reveal'
import { CTABand } from '../components/ui/CTABand'
import { usePages } from '../components/PagesContext'
import { useTexts } from '../components/TextsContext'

const ICONS = [Zap, ShieldCheck, Leaf, FolderKanban]

/** Vue d'ensemble des 4 domaines d'expertise. */
export function Expertises() {
  const { texts: T } = useTexts()
  const { expertises } = usePages()
  return (
    <>
      <PageHero
        eyebrow="Nos expertises"
        title={T['page.expertises.title']}
        description={T['page.expertises.desc']}
        image="/images/expertise-energie.jpg"
      />

      <section className="py-20 sm:py-24">
        <div className="container-site space-y-10">
          {expertises.map((e, i) => {
            const Icon = ICONS[i]
            const flip = i % 2 === 1
            return (
              <Stagger key={e.slug} className="grid gap-10 rounded-3xl border border-navy/10 bg-white p-6 shadow-card sm:p-8 lg:grid-cols-2 lg:items-center lg:gap-14">
                <StaggerItem className={flip ? 'lg:order-2' : ''}>
                  <div className="relative overflow-hidden rounded-2xl">
                    <img
                      src={e.image}
                      alt={`Domaine d'expertise : ${e.title}`}
                      className="aspect-[4/3] w-full object-cover"
                      loading="lazy"
                    />
                    <span className="absolute left-5 top-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-vert shadow-lift">
                      <Icon size={28} strokeWidth={2.2} aria-hidden />
                    </span>
                  </div>
                </StaggerItem>

                <StaggerItem className={flip ? 'lg:order-1' : ''}>
                  <div className="px-1 py-2">
                    <span className="eyebrow">{`0${i + 1} — Expertise`}</span>
                    <h2 className="mt-4 text-2xl font-black sm:text-3xl">{e.title}</h2>
                    <p className="mt-2 font-bold text-vert-dark">{e.tagline}</p>
                    <p className="mt-4 leading-relaxed text-navy/70">{e.intro}</p>

                    <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                      {e.prestations.slice(0, 6).map((p) => (
                        <li key={p.title} className="flex items-start gap-2.5 text-sm text-navy/75">
                          <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-soleil" />
                          {p.title}
                        </li>
                      ))}
                    </ul>

                    <div className="mt-7 flex flex-wrap gap-3">
                      <Link
                        to={`/expertises/${e.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:bg-navy-light"
                      >
                        En savoir plus
                        <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" aria-hidden />
                      </Link>
                      <Link
                        to="/contact?type=devis"
                        className="inline-flex items-center gap-2 rounded-full border-2 border-navy/20 px-6 py-3 text-xs font-black uppercase tracking-[0.14em] text-navy transition hover:border-navy hover:bg-navy hover:text-white"
                      >
                        Demander un devis
                      </Link>
                    </div>
                  </div>
                </StaggerItem>
              </Stagger>
            )
          })}
        </div>
      </section>

      <CTABand />
    </>
  )
}

export function ExpertisesHeading() {
  return <SectionHeading eyebrow="Expertises" title="Nos domaines" />
}
