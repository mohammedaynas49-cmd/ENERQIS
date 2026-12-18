import { Link } from 'react-router-dom'
import {
  Compass,
  Search,
  BadgeCheck,
  GraduationCap,
  Wrench,
  FolderKanban,
  Users,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Stagger, StaggerItem } from '../components/ui/Reveal'
import { CTABand } from '../components/ui/CTABand'
import { usePages } from '../components/PagesContext'
import { useTexts } from '../components/TextsContext'
import type { Service } from '../data/types'

const ICONS: Record<Service['icon'], typeof Compass> = {
  compass: Compass,
  search: Search,
  badge: BadgeCheck,
  graduation: GraduationCap,
  wrench: Wrench,
  folder: FolderKanban,
  users: Users,
}

/** Catalogue visuel des services (fiches descriptives). */
export function Services() {
  const { texts: T } = useTexts()
  const { services } = usePages()
  return (
    <>
      <PageHero
        eyebrow="Nos services"
        title={T['page.services.title']}
        description={T['page.services.desc']}
        image="/images/services.jpg"
      >
        <Link
          to="/contact?type=devis"
          className="inline-flex items-center gap-2 rounded-full bg-soleil px-7 py-3.5 text-sm font-black uppercase tracking-[0.12em] text-navy transition hover:bg-soleil-dark hover:text-white"
        >
          Demander un devis <ArrowRight size={16} aria-hidden />
        </Link>
      </PageHero>

      <section className="py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Catalogue"
            title="Sept services pour couvrir tout le cycle."
            description="Chaque intervention est cadrée par un périmètre, des livrables et des critères de réussite définis avec vous."
          />

          <Stagger className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => {
              const Icon = ICONS[s.icon]
              return (
                <StaggerItem key={s.slug} className="h-full">
                  <article className="group flex h-full flex-col rounded-3xl border border-navy/10 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-vert/40 hover:shadow-lift">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-vert transition group-hover:bg-vert group-hover:text-white">
                      <Icon size={26} strokeWidth={2} aria-hidden />
                    </span>
                    <h3 className="mt-5 text-lg font-black leading-snug">{s.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/65">{s.description}</p>

                    <p className="mt-5 text-xs font-black uppercase tracking-[0.16em] text-turquoise-dark">
                      Livrables clés
                    </p>
                    <ul className="mt-3 space-y-2">
                      {s.livrables.map((l) => (
                        <li key={l} className="flex items-start gap-2 text-sm text-navy/70">
                          <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-vert" aria-hidden />
                          {l}
                        </li>
                      ))}
                    </ul>

                    <Link
                      to="/contact?type=devis"
                      className="mt-6 inline-flex items-center gap-1.5 self-start rounded-full bg-navy px-5 py-2.5 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:bg-navy-light"
                    >
                      Demander ce service <ArrowRight size={14} aria-hidden />
                    </Link>
                  </article>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* Bandeau "comment ça marche" */}
      <section className="bg-mist py-16 sm:py-20">
        <div className="container-site grid gap-8 md:grid-cols-3">
          {[
            {
              n: '01',
              t: 'Vous décrivez votre besoin',
              d: 'Formulaire, appel ou message WhatsApp : un expert vous rappelle sous 48 h ouvrées.',
            },
            {
              n: '02',
              t: 'Nous cadrons la mission',
              d: 'Visite de cadrage, périmètre, livrables, planning et budget — proposition claire et détaillée.',
            },
            {
              n: '03',
              t: 'Nous déployons & mesurons',
              d: 'Exécution, points réguliers, restitution devant la direction et suivi des résultats.',
            },
          ].map((s, i) => (
            <StaggerItem key={s.n} className="h-full">
              <div className="h-full rounded-3xl bg-white p-7 shadow-card">
                <span className="text-3xl font-black text-soleil">{s.n}</span>
                <h3 className="mt-3 text-base font-black">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy/65">{s.d}</p>
              </div>
            </StaggerItem>
          ))}
        </div>
      </section>

      <CTABand />
    </>
  )
}
