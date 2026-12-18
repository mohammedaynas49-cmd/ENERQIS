import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowRight, CheckCircle2, FileCheck2, Target, Users, ChevronRight } from 'lucide-react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { CTABand } from '../components/ui/CTABand'
import { ButtonLink } from '../components/ui/Button'
import { usePages } from '../components/PagesContext'

/** Visualisation illustrative — performance énergétique (exemple de restitution). */
function EnergyChart() {
  const data = [
    { mois: 'Jan', avant: 100, apres: 94 },
    { mois: 'Fév', avant: 98, apres: 90 },
    { mois: 'Mar', avant: 101, apres: 88 },
    { mois: 'Avr', avant: 97, apres: 84 },
    { mois: 'Mai', avant: 99, apres: 82 },
    { mois: 'Juin', avant: 103, apres: 83 },
    { mois: 'Juil', avant: 106, apres: 81 },
    { mois: 'Août', avant: 104, apres: 79 },
  ]
  return (
    <figure className="rounded-3xl border border-navy/10 bg-white p-6 shadow-card">
      <figcaption className="mb-4 flex items-baseline justify-between gap-3">
        <span className="text-sm font-black uppercase tracking-[0.14em] text-navy">
          Indice de consommation énergétique
        </span>
        <span className="text-xs text-navy/50">Visualisation illustrative</span>
      </figcaption>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 6, right: 6, left: -22, bottom: 0 }}>
            <defs>
              <linearGradient id="gradAvant" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#102B46" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#102B46" stopOpacity={0.02} />
              </linearGradient>
              <linearGradient id="gradApres" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#20A67A" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#20A67A" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#102B46" strokeOpacity={0.08} />
            <XAxis dataKey="mois" tick={{ fontSize: 11, fill: '#102B46' }} tickLine={false} axisLine={false} />
            <YAxis tick={{ fontSize: 11, fill: '#102B46' }} tickLine={false} axisLine={false} />
            <Tooltip
              contentStyle={{ borderRadius: 12, borderColor: '#102B46', fontSize: 12 }}
              formatter={(v: number, name: string) => [v, name === 'avant' ? 'Situation initiale' : 'Après accompagnement']}
            />
            <Area type="monotone" dataKey="avant" stroke="#102B46" strokeWidth={2} fill="url(#gradAvant)" />
            <Area type="monotone" dataKey="apres" stroke="#20A67A" strokeWidth={2.5} fill="url(#gradApres)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-3 flex gap-5 text-xs text-navy/60">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-navy" aria-hidden /> Situation initiale
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-vert" aria-hidden /> Après plan d’actions
        </span>
      </div>
    </figure>
  )
}

/** Visualisation illustrative — répartition des émissions (exemple de restitution). */
function EmissionsChart() {
  const data = [
    { poste: 'Scope 1 — combustion', tonnes: 420 },
    { poste: 'Scope 2 — électricité', tonnes: 310 },
    { poste: 'Achats & intrants', tonnes: 260 },
    { poste: 'Transport & logistique', tonnes: 150 },
    { poste: 'Déchets & eau', tonnes: 60 },
  ]
  const colors = ['#102B46', '#26A6B8', '#20A67A', '#F2A541', '#9BB3C7']
  return (
    <figure className="rounded-3xl border border-navy/10 bg-white p-6 shadow-card">
      <figcaption className="mb-4 flex items-baseline justify-between gap-3">
        <span className="text-sm font-black uppercase tracking-[0.14em] text-navy">
          Exemple de répartition des émissions
        </span>
        <span className="text-xs text-navy/50">Visualisation illustrative</span>
      </figcaption>
      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 4, right: 16, left: 8, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#102B46" strokeOpacity={0.08} horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 11, fill: '#102B46' }} tickLine={false} axisLine={false} />
            <YAxis
              type="category"
              dataKey="poste"
              width={150}
              tick={{ fontSize: 11, fill: '#102B46' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              cursor={{ fill: '#102B46', fillOpacity: 0.05 }}
              contentStyle={{ borderRadius: 12, borderColor: '#102B46', fontSize: 12 }}
              formatter={(v: number) => [`${v} tCO₂e (exemple)`, 'Émissions']}
            />
            <Bar dataKey="tonnes" radius={[0, 8, 8, 0]} barSize={18}>
              {data.map((_, i) => (
                <Cell key={i} fill={colors[i % colors.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </figure>
  )
}

/** Page de détail d'une expertise (4 domaines). */
export function ExpertiseDetail() {
  const { slug } = useParams()
  const { expertises } = usePages()
  const expertise = expertises.find((e) => e.slug === slug)
  if (!expertise) return <Navigate to="/expertises" replace />

  const others = expertises.filter((e) => e.slug !== expertise.slug)

  return (
    <>
      <PageHero
        eyebrow="Expertise"
        title={expertise.title}
        description={expertise.tagline}
        image={expertise.image}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink to="/contact?type=devis" variant="accent">
            Demander un devis
          </ButtonLink>
          <ButtonLink to="/contact" variant="light">
            Parler à un expert
          </ButtonLink>
        </div>
      </PageHero>

      {/* Intro + enjeux */}
      <section className="py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <span className="eyebrow">Présentation générale</span>
            <p className="mt-5 text-lg leading-relaxed text-navy/80">{expertise.intro}</p>

            <div className="mt-10 rounded-3xl bg-mist p-7">
              <h2 className="flex items-center gap-2.5 text-xl font-black">
                <Target size={20} className="text-soleil" aria-hidden />
                Enjeux & problématiques du secteur
              </h2>
              <ul className="mt-5 space-y-3.5">
                {expertise.enjeux.map((enjeu) => (
                  <li key={enjeu} className="flex items-start gap-3 text-sm leading-relaxed text-navy/75">
                    <ChevronRight size={16} className="mt-0.5 shrink-0 text-vert" aria-hidden />
                    {enjeu}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-2">
            <div className="sticky top-28 rounded-3xl border border-navy/10 p-7">
              <h3 className="flex items-center gap-2 text-lg font-black">
                <FileCheck2 size={19} className="text-turquoise" aria-hidden /> Référentiels & normes
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {expertise.referentiels.map((r) => (
                  <li
                    key={r}
                    className="rounded-full border border-navy/15 bg-mist px-3.5 py-1.5 text-xs font-black text-navy"
                  >
                    {r}
                  </li>
                ))}
              </ul>

              <h3 className="mt-8 flex items-center gap-2 text-lg font-black">
                <CheckCircle2 size={19} className="text-vert" aria-hidden /> Bénéfices pour nos clients
              </h3>
              <ul className="mt-4 space-y-3">
                {expertise.benefices.map((b) => (
                  <li key={b} className="flex items-start gap-2.5 text-sm text-navy/75">
                    <CheckCircle2 size={16} className="mt-0.5 shrink-0 text-vert" aria-hidden />
                    {b}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Prestations */}
      <section className="bg-mist py-16 sm:py-24">
        <div className="container-site">
          <SectionHeading
            align="left"
            eyebrow="Nos prestations"
            title="Ce que nous proposons concrètement."
            description="Des missions modulaires, du diagnostic ponctuel à l’accompagnement longue durée."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {expertise.prestations.map((p, i) => (
              <StaggerItem key={p.title}>
                <div className="group h-full rounded-3xl bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-xs font-black text-soleil">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-4 text-base font-black leading-snug">{p.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy/65">{p.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Méthodologie */}
      <section className="py-16 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Méthodologie"
            title="Notre façon de conduire la mission."
            description="Une démarche progressive, jalonnée de points de contrôle avec vos équipes."
          />
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {expertise.methodologie.map((m, i) => (
              <Reveal key={m.title} delay={i * 0.08}>
                <li className="relative h-full rounded-3xl border border-navy/10 p-7">
                  <span aria-hidden className="absolute right-5 top-4 text-5xl font-black text-navy/5">
                    {i + 1}
                  </span>
                  <span className="text-xs font-black tracking-[0.25em] text-turquoise-dark">
                    PHASE {String(i + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-3 text-base font-black">{m.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy/65">{m.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Visualisations */}
      {(expertise.slug === 'energie' || expertise.slug === 'environnement') && (
        <section className="bg-mist py-16 sm:py-24">
          <div className="container-site grid gap-8 lg:grid-cols-2 lg:items-center">
            <Reveal>
              <span className="eyebrow">Visualisation de données</span>
              <h2 className="mt-4 text-3xl font-black">
                {expertise.slug === 'energie'
                  ? 'Mesurer pour piloter : le tableau de bord énergétique.'
                  : 'Cartographier pour réduire : votre empreinte carbone.'}
              </h2>
              <p className="mt-5 leading-relaxed text-navy/70">
                {expertise.slug === 'energie'
                  ? "Chaque recommandation d'audit s'appuie sur des mesures réelles et se traduit en courbes de performance compréhensibles par la direction comme par les équipes d'exploitation. L'exemple ci-contre illustre l'évolution type d'un indice de consommation après déploiement d'un plan d'actions."
                  : "Le calcul de votre empreinte carbone identifie les postes prioritaires : c'est la base d'un plan de réduction crédible et d'un reporting conforme aux attentes de vos clients et financeurs. L'exemple ci-contre illustre une répartition type d'émissions par poste."}
              </p>
              <ul className="mt-6 space-y-3">
                {(expertise.slug === 'energie'
                  ? [
                      'Sous-comptage par atelier et par utilité.',
                      'Tableaux de bord temps réel pour les décideurs.',
                      'Vérification des économies après travaux.',
                    ]
                  : [
                      'Scopes 1, 2 et 3 selon votre maturité data.',
                      'Facteurs d’émission documentés et traçables.',
                      'Plan de réduction chiffré et suivi annuel.',
                    ]
                ).map((t) => (
                  <li key={t} className="flex items-center gap-2.5 text-sm font-bold text-navy/80">
                    <span aria-hidden className="h-2 w-2 rounded-full bg-soleil" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.12}>
              {expertise.slug === 'energie' ? <EnergyChart /> : <EmissionsChart />}
            </Reveal>
          </div>
        </section>
      )}

      {/* Autres expertises */}
      <section className="py-16 sm:py-20">
        <div className="container-site">
          <SectionHeading align="left" eyebrow="Explorer aussi" title="Nos autres expertises." />
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {others.map((o) => (
              <Reveal key={o.slug}>
                <Link
                  to={`/expertises/${o.slug}`}
                  className="group flex items-center justify-between gap-4 rounded-2xl border border-navy/10 p-6 transition hover:border-vert/50 hover:shadow-card"
                >
                  <div>
                    <p className="text-xs font-black uppercase tracking-[0.16em] text-turquoise-dark">Expertise</p>
                    <p className="mt-1.5 font-black leading-snug">{o.navTitle}</p>
                  </div>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-mist text-navy transition group-hover:bg-vert group-hover:text-white">
                    <ArrowRight size={18} aria-hidden />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTABand />
    </>
  )
}
