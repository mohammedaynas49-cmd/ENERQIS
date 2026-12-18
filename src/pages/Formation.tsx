import { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Clock,
  Users,
  MonitorPlay,
  BookOpen,
  Target,
  CalendarCheck,
  ChevronDown,
  GraduationCap,
} from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { CTABand } from '../components/ui/CTABand'
import { ContactForm } from '../components/forms/ContactForm'
import { usePages } from '../components/PagesContext'
import type { Formation as FormationT } from '../data/types'
import { useTexts } from '../components/TextsContext'

const CATEGORIES = ['Toutes', 'ISO', 'QHSE', 'Management', 'Énergie', 'Environnement'] as const

const CATEGORY_COLORS: Record<string, string> = {
  ISO: 'bg-turquoise/10 text-turquoise-dark',
  QHSE: 'bg-soleil/15 text-soleil-dark',
  Management: 'bg-navy/10 text-navy',
  Énergie: 'bg-vert/10 text-vert-dark',
  Environnement: 'bg-vert/10 text-vert-dark',
}

function FormationCard({
  formation,
  open,
  onToggle,
}: {
  formation: FormationT
  open: boolean
  onToggle: () => void
}) {
  return (
    <article className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card transition hover:shadow-lift">
      <div className="p-7">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-[0.65rem] font-black uppercase tracking-[0.14em] ${CATEGORY_COLORS[formation.category]}`}>
            {formation.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy/55">
            <Clock size={13} aria-hidden /> {formation.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold text-navy/55">
            <MonitorPlay size={13} aria-hidden /> {formation.format}
          </span>
        </div>

        <h3 className="mt-4 text-lg font-black leading-snug">{formation.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-navy/65">{formation.summary}</p>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onToggle}
            aria-expanded={open}
            className="inline-flex items-center gap-1.5 rounded-full bg-mist px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-navy transition hover:bg-navy hover:text-white"
          >
            Voir la fiche
            <ChevronDown size={14} className={`transition-transform ${open ? 'rotate-180' : ''}`} aria-hidden />
          </button>
          <a
            href="#demande"
            className="inline-flex items-center gap-1.5 rounded-full bg-soleil px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-navy transition hover:bg-soleil-dark hover:text-white"
          >
            <CalendarCheck size={14} aria-hidden /> Demander cette formation
          </a>
        </div>
      </div>

      <div className={`grid transition-all duration-300 ${open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="border-t border-navy/10 bg-mist/70 p-7">
            <div className="grid gap-7 md:grid-cols-2">
              <div>
                <h4 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.12em] text-turquoise-dark">
                  <Target size={15} aria-hidden /> Objectifs
                </h4>
                <ul className="mt-3 space-y-2">
                  {formation.objectifs.map((o) => (
                    <li key={o} className="flex items-start gap-2 text-sm text-navy/75">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-vert" />
                      {o}
                    </li>
                  ))}
                </ul>

                <h4 className="mt-6 flex items-center gap-2 text-sm font-black uppercase tracking-[0.12em] text-turquoise-dark">
                  <Users size={15} aria-hidden /> Public cible
                </h4>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {formation.publicCible.map((p) => (
                    <li key={p} className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-navy/75 ring-1 ring-navy/10">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 text-sm font-black uppercase tracking-[0.12em] text-turquoise-dark">
                  <BookOpen size={15} aria-hidden /> Programme
                </h4>
                <ol className="mt-3 space-y-2.5">
                  {formation.programme.map((m, i) => (
                    <li key={m} className="flex items-start gap-3 text-sm text-navy/75">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-navy text-[0.6rem] font-black text-white">
                        {i + 1}
                      </span>
                      {m}
                    </li>
                  ))}
                </ol>
                <p className="mt-4 rounded-xl bg-white px-4 py-3 text-xs text-navy/60 ring-1 ring-navy/10">
                  <strong className="text-navy">Modalités :</strong> {formation.format} — durée{' '}
                  <strong className="text-navy">{formation.duration}</strong>. Programme adaptable au contexte de
                  votre organisation (intra-entreprise).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

/** Page catalogue de formations + fiche + formulaire de demande. */
export function Formation() {
  const { texts: T } = useTexts()
  const { formations } = usePages()
  const [category, setCategory] = useState<(typeof CATEGORIES)[number]>('Toutes')
  const [openSlug, setOpenSlug] = useState<string | null>(null)
  const [searchParams, setSearchParams] = useSearchParams()
  const formRef = useRef<HTMLDivElement>(null)
  const [prefill, setPrefill] = useState('')

  const list = category === 'Toutes' ? formations : formations.filter((f) => f.category === category)

  // Pré-remplissage via ?formation=slug (bouton « Demander cette formation »)
  useEffect(() => {
    const slug = searchParams.get('formation')
    const found = slug ? formations.find((f) => f.slug === slug) : undefined
    if (found) {
      setPrefill(found.title)
      setOpenSlug(slug)
      const t = setTimeout(() => formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 150)
      return () => clearTimeout(t)
    }
  }, [searchParams])

  return (
    <>
      <PageHero
        eyebrow="Formation professionnelle"
        title={T['page.formation.title']}
        description={T['page.formation.desc']}
        image="/images/formation.jpg"
      />

      {/* Catalogue */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Catalogue"
            title="8 formations phares, contenus modulables."
            description="Chaque fiche détaille objectifs, public cible, programme et modalités. Besoin spécifique ? Nous concevons un programme sur mesure."
          />

          <Reveal className="mt-10 flex flex-wrap justify-center gap-2.5" delay={0.05}>
            {CATEGORIES.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCategory(c)}
                aria-pressed={category === c}
                className={`rounded-full px-5 py-2.5 text-xs font-black uppercase tracking-[0.12em] transition ${
                  category === c
                    ? 'bg-navy text-white shadow-soft'
                    : 'border border-navy/15 text-navy/70 hover:border-navy hover:text-navy'
                }`}
              >
                {c}
              </button>
            ))}
          </Reveal>

          <Stagger className="mt-12 grid gap-7 lg:grid-cols-2">
            {list.map((f) => (
              <StaggerItem key={f.slug} className="h-full">
                <FormationCard
                  formation={f}
                  open={openSlug === f.slug}
                  onToggle={() => {
                    setOpenSlug(openSlug === f.slug ? null : f.slug)
                    if (openSlug !== f.slug) setPrefill(f.title)
                    setSearchParams(openSlug === f.slug ? {} : { formation: f.slug }, { replace: true })
                  }}
                />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Formulaire de demande */}
      <section id="demande" ref={formRef} className="bg-mist py-20 sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-2">
            <span className="eyebrow">Demande de formation</span>
            <h2 className="mt-4 text-3xl font-black">Planifiez votre session.</h2>
            <p className="mt-5 leading-relaxed text-navy/70">
              Indiquez la formation visée et le contexte de vos équipes : nous revenons vers vous avec un
              programme détaillé, un calendrier de sessions et un devis intra-entreprise.
            </p>
            <ul className="mt-7 space-y-4">
              {[
                { icon: GraduationCap, t: 'Formateurs certifiés', d: 'Praticiens de terrain, pas uniquement théoriciens.' },
                { icon: MonitorPlay, t: 'Formats flexibles', d: 'Présentiel, distanciel, intra-entreprise, sur site.' },
                { icon: CalendarCheck, t: 'Calendrier sur demande', d: 'Sessions ouvertes et parcours dédiés.' },
              ].map(({ icon: Icon, t, d }) => (
                <li key={t} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-vert shadow-card">
                    <Icon size={20} aria-hidden />
                  </span>
                  <span>
                    <strong className="block text-sm font-black">{t}</strong>
                    <span className="text-sm text-navy/65">{d}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-3">
            <div className="rounded-3xl bg-white p-7 shadow-soft sm:p-9">
              <ContactForm
                type="formation"
                defaultInterest="Formation professionnelle"
                defaultMessage={prefill ? `Je souhaite recevoir le programme détaillé pour la formation : « ${prefill} ».` : ''}
                key={prefill}
              />
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Un programme sur mesure pour vos équipes ?"
        description="Nous concevons des formations contextualisées à votre secteur, vos équipements et vos enjeux réglementaires."
      />
    </>
  )
}
