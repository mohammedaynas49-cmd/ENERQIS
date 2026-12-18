import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Zap,
  ShieldCheck,
  Leaf,
  FolderKanban,
  Search,
  Layers3,
  Rocket,
  TrendingUp,
  Award,
  HeartHandshake,
  Lightbulb,
} from 'lucide-react'
import { ButtonLink } from '../components/ui/Button'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Counter } from '../components/ui/Counter'
import { CTABand } from '../components/ui/CTABand'
import { NewsSlider } from '../components/ui/NewsSlider'
import { useTexts } from '../components/TextsContext'
import { highlight } from '../lib/highlight'
import { usePages } from '../components/PagesContext'
import { APPROCHE, ENGAGEMENTS, SITE, STATS } from '../data/site'

const EXPERTISE_ICONS = [Zap, ShieldCheck, Leaf, FolderKanban]
const APPROCHE_ICONS = [Search, Layers3, Rocket, TrendingUp]
const ENGAGEMENT_ICONS = [Award, ShieldCheck, Lightbulb, HeartHandshake]

export function Home() {
  const { texts: T } = useTexts()
  const { expertises } = usePages()

  return (
    <>
      {/* ============ ACTUALITÉS — grand carrousel central ============ */}
      <NewsSlider />

      {/* ============ HERO ============ */}
      <section className="relative isolate flex min-h-[calc(100dvh-5rem)] items-center overflow-hidden bg-navy">
        <img
          src="/images/hero.jpg"
          alt="Installations d'énergies renouvelables : solaire, éolien et ingénierie industrielle"
          className="absolute inset-0 h-full w-full object-cover object-[70%_center]"
        />
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-r from-navy via-navy/88 to-navy/35 sm:to-navy/20"
        />
        <div aria-hidden className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-navy to-transparent" />

        <div className="container-site relative py-20">
          <Reveal className="max-w-3xl">
            <span className="eyebrow !text-turquoise">{T['home.hero.eyebrow']}</span>
            <h1 className="mt-5 text-4xl font-black leading-[1.08] text-white sm:text-5xl lg:text-[3.7rem]">
              {highlight(T['home.hero.headline'])}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">{T['home.hero.accroche']}</p>
            <p
              className="mt-5 max-w-xl text-xs font-bold leading-relaxed tracking-[0.2em] text-white/55 sm:text-sm"
              lang="en"
            >
              {T['home.hero.slogan']}
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink to="/expertises" variant="green" size="lg">
                {T['home.hero.cta1']} <ArrowRight size={16} strokeWidth={2.5} aria-hidden />
              </ButtonLink>
              <ButtonLink to="/contact?type=devis" variant="accent" size="lg">
                {T['home.hero.cta2']}
              </ButtonLink>
            </div>

            <ul className="mt-10 flex flex-wrap gap-2.5" aria-label="Référentiels maîtrisés">
              {['ISO 9001', 'ISO 14001', 'ISO 45001', 'ISO 50001', 'PMI / PMP'].map((r) => (
                <li
                  key={r}
                  className="rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-black uppercase tracking-[0.14em] text-white/90 backdrop-blur-sm"
                >
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>


      {/* ============ QUI SOMMES-NOUS ============ 
      <section className="py-20 sm:py-28">
        <div className="container-site grid items-center gap-14 lg:grid-cols-2">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-3xl shadow-lift">
              <img
                src="/images/about.jpg"
                alt="L'équipe ENERQIS en session de travail"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-7 left-6 right-6 rounded-2xl bg-navy p-5 shadow-lift sm:left-10 sm:right-auto sm:w-80">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-turquoise">Notre promesse</p>
              <p className="mt-2 text-sm font-bold leading-relaxed text-white">
                {T['home.about.promise']}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <span className="eyebrow">Qui sommes-nous ?</span>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl lg:text-[2.6rem]">
              {highlight(T['home.about.title'])}
            </h2>
            <div className="mt-6 space-y-4 text-navy/75 leading-relaxed">
              <p>{T['home.about.p1']}</p>
              <p>{T['home.about.p2']}</p>
              <p>{T['home.about.p3']}</p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink to="/a-propos" variant="outline">
                En savoir plus sur nous
              </ButtonLink>
              <ButtonLink to="/references" variant="primary">
                Voir nos références
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============ DOMAINES D'EXPERTISE ============ */}
      <section className="bg-mist py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Nos domaines d'expertise"
            title={<>{highlight(T['home.expertises.title'])}</>}
            description={T['home.expertises.desc']}
          />

          <Stagger className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {expertises.map((e, i) => {
              const Icon = EXPERTISE_ICONS[i]
              return (
                <StaggerItem key={e.slug}>
                  <Link
                    to={`/expertises/${e.slug}`}
                    className="group flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={e.image}
                        alt=""
                        aria-hidden
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                        loading="lazy"
                      />
                      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy/70 to-transparent" />
                      <span className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-vert shadow-soft">
                        <Icon size={24} strokeWidth={2.2} aria-hidden />
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg font-black leading-snug">{e.title}</h3>
                      <p className="mt-3 flex-1 text-sm leading-relaxed text-navy/65">{e.tagline}</p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-[0.14em] text-vert-dark">
                        En savoir plus
                        <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" aria-hidden />
                      </span>
                    </div>
                  </Link>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>

      {/* ============ CHIFFRES CLÉS ============ */}
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <Reveal className="mb-10 flex flex-col items-center text-center">
            <span className="eyebrow">Nos chiffres clés</span>
            <h2 className="mt-3 text-3xl font-black sm:text-4xl">{T['home.stats.title']}</h2>
          </Reveal>
          <Stagger className="grid grid-cols-2 gap-6 lg:grid-cols-4">
            {STATS.map((s) => (
              <StaggerItem key={s.label}>
                <div className="rounded-3xl border border-navy/10 bg-mist px-6 py-10 text-center transition hover:border-vert/40 hover:shadow-card">
                  <p className="text-4xl font-black text-navy sm:text-5xl">
                    <Counter value={s.value} suffix={s.suffix} />
                  </p>
                  <p className="mt-3 text-sm font-bold uppercase tracking-wide text-navy/60">{s.label}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
          <p className="mt-8 text-center text-xs text-navy/45">
            ※ Indicateurs de démonstration — valeurs modifiables dans <code className="font-mono">src/data/site.ts</code>,
            à confirmer par le cabinet avant publication.
          </p>
        </div>
      </section>

      {/* ============ NOTRE APPROCHE ============ */}
      <section className="bg-navy py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading
            light
            eyebrow="Notre approche"
            title={T['home.approche.title']}
            description={T['home.approche.desc']}
          />
          <div className="relative mt-16">
            <div
              aria-hidden
              className="absolute left-0 right-0 top-10 hidden h-px bg-gradient-to-r from-transparent via-white/25 to-transparent lg:block"
            />
            <Stagger className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {APPROCHE.map((step, i) => {
                const Icon = APPROCHE_ICONS[i]
                return (
                  <StaggerItem key={step.step} className="relative">
                    <div className="relative flex flex-col items-center text-center">
                      <span className="relative z-10 flex h-20 w-20 items-center justify-center rounded-full border border-white/20 bg-navy-light text-soleil">
                        <Icon size={26} strokeWidth={2} aria-hidden />
                      </span>
                      <span className="mt-5 text-xs font-black tracking-[0.3em] text-turquoise">{step.step}</span>
                      <h3 className="mt-2 text-lg font-black text-white">{step.title}</h3>
                      <p className="mt-3 max-w-[16rem] text-sm leading-relaxed text-white/65">{step.description}</p>
                    </div>
                  </StaggerItem>
                )
              })}
            </Stagger>
          </div>
        </div>
      </section>

      {/* ============ NOS ENGAGEMENTS ============ */}
      <section className="py-20 sm:py-28">
        <div className="container-site">
          <SectionHeading
            eyebrow="Nos engagements"
            title={T['home.engagements.title']}
            description={T['home.engagements.desc']}
          />
          <Stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENTS.map((eng, i) => {
              const Icon = ENGAGEMENT_ICONS[i]
              return (
                <StaggerItem key={eng.key}>
                  <div className="group h-full rounded-3xl border border-navy/10 bg-white p-7 transition duration-300 hover:border-vert/40 hover:shadow-lift">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-mist text-vert transition group-hover:bg-vert group-hover:text-white">
                      <Icon size={26} strokeWidth={2} aria-hidden />
                    </span>
                    <h3 className="mt-5 text-base font-black">{eng.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-navy/65">{eng.description}</p>
                  </div>
                </StaggerItem>
              )
            })}
          </Stagger>
        </div>
      </section>


      <CTABand />
    </>
  )
}
