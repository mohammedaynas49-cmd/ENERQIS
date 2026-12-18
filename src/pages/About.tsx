import { CheckCircle2, Target, Eye, Compass } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { SectionHeading } from '../components/ui/SectionHeading'
import { Reveal, Stagger, StaggerItem } from '../components/ui/Reveal'
import { CTABand } from '../components/ui/CTABand'
import { ButtonLink } from '../components/ui/Button'
import { APPROCHE, ENGAGEMENTS, SITE, VALEURS } from '../data/site'
import { useTexts } from '../components/TextsContext'

export function About() {
  const { texts: T } = useTexts()
  return (
    <>
      <PageHero
        eyebrow="À propos d'ENERQIS"
        title={T['page.about.title']}
        description={T['page.about.desc']}
        image="/images/about.jpg"
      />

      {/* Histoire & présentation */}
      <section className="py-20 sm:py-24">
        <div className="container-site grid gap-14 lg:grid-cols-2 lg:items-start">
          <Reveal>
            <span className="eyebrow">Présentation du cabinet</span>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">
              Un cabinet né d’une conviction : la conformité ne suffit pas, il faut la performance.
            </h2>
            <div className="mt-6 space-y-4 leading-relaxed text-navy/75">
              <p>
                <strong className="text-navy">ENERQIS</strong> accompagne les organisations qui veulent allier
                exigence réglementaire et résultats opérationnels. Basé à Casablanca, le cabinet intervient
                auprès des industriels, des promoteurs, des collectivités et des institutions sur l’ensemble du
                territoire.
              </p>
              <p>
                Nos missions couvrent le cycle complet : diagnostic, conception, déploiement, formation,
                audit et amélioration continue — en énergie, santé-sécurité au travail, environnement et
                management de projet.
              </p>
              <p>
                Nous croyons aux dispositifs simples à piloter, aux indicateurs qui servent à décider, et aux
                transferts de compétences qui rendent vos équipes autonomes. Un mandat réussi est un mandat où
                l’on n’est plus nécessaire au quotidien.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink to="/expertises" variant="green">
                Découvrir nos expertises
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline">
                Rencontrer l’équipe
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="grid gap-6 sm:grid-cols-2">
            <div className="rounded-3xl bg-mist p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-turquoise shadow-card">
                <Eye size={24} aria-hidden />
              </span>
              <h3 className="mt-5 flex items-center gap-2 text-lg font-black">
                <Target size={18} className="text-vert" aria-hidden /> Vision
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-navy/70">
                Devenir le partenaire de référence des organisations qui font de la durabilité et de la sécurité
                un avantage compétitif au Maroc et dans la région.
              </p>
            </div>
            <div className="rounded-3xl bg-navy p-7 text-white">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 text-soleil">
                <Compass size={24} aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-black">Mission</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/75">
                Concevoir et déployer des solutions intégrées — audits, systèmes de management, formations,
                pilotage de projet — qui ameurent durablement la sécurité, l’efficacité et la conformité de
                nos clients.
              </p>
            </div>
            <div className="rounded-3xl border border-navy/10 p-7 sm:col-span-2">
              <h3 className="text-lg font-black">Ce qui nous distingue</h3>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                {[
                  'Consultants certifiés et expérimentés sur le terrain',
                  'Interventions sur les 4 expertises avec un interlocuteur unique',
                  'Livrables actionnables, chiffrés et priorisés',
                  'Accompagnement jusqu’à la certification et au-delà',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-navy/75">
                    <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-vert" aria-hidden />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Valeurs */}
      <section className="bg-mist py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Valeurs fondamentales"
            title="Les principes qui guident nos décisions."
            description="Quatre valeurs, vécues au quotidien dans la relation avec nos clients et nos équipes."
          />
          <Stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALEURS.map((v, i) => (
              <StaggerItem key={v.title}>
                <div className="h-full rounded-3xl bg-white p-7 shadow-card transition hover:shadow-lift">
                  <span className="text-4xl font-black text-soleil/80">0{i + 1}</span>
                  <h3 className="mt-4 text-lg font-black">{v.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-navy/65">{v.description}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Approche méthodologique */}
      <section className="py-20 sm:py-24">
        <div className="container-site">
          <SectionHeading
            eyebrow="Approche méthodologique"
            title="Une méthode structurée, adaptée à votre maturité."
            description="Quatre phases éprouvées, quel que soit le domaine d’intervention."
          />
          <ol className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {APPROCHE.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.08}>
                <li className="relative h-full rounded-3xl border border-navy/10 p-7">
                  <span className="text-xs font-black tracking-[0.3em] text-turquoise-dark">ÉTAPE {step.step}</span>
                  <h3 className="mt-3 text-lg font-black">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-navy/65">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Équipe & qualité */}
      <section className="bg-navy py-20 text-white sm:py-24">
        <div className="container-site grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <span className="eyebrow !text-turquoise">Équipe & consultants</span>
            <h2 className="mt-4 text-3xl font-black sm:text-4xl">Des profils pluridisciplinaires, un seul standard.</h2>
            <p className="mt-5 leading-relaxed text-white/75">
              Le cabinet réunit des ingénieurs, des auditeurs, des chefs de projet et des formateurs certifiés —
              PMP, auditeurs ISO, spécialistes SST et énergie — issus d’expériences industrielles et
              opérationnelles. Selon la mission, l’équipe est constituée sur mesure, avec un responsable de
              mission dédié comme interlocuteur unique.
            </p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {[
                'Ingénieurs énergie & environnement',
                'Auditeurs / conseillers QHSE',
                'Chefs de projet PMP / PMI',
                'Formateurs certifiés ISO & HSE',
              ].map((p) => (
                <li key={p} className="flex items-center gap-2.5 rounded-xl bg-white/5 px-4 py-3 text-sm">
                  <CheckCircle2 size={16} className="text-vert" aria-hidden />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur-sm">
              <h3 className="text-xl font-black">Engagement qualité & amélioration continue</h3>
              <ul className="mt-6 space-y-4 text-sm text-white/75">
                {ENGAGEMENTS.map((e) => (
                  <li key={e.key} className="flex gap-3">
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-soleil" aria-hidden />
                    <span>
                      <strong className="text-white">{e.title} — </strong>
                      {e.description}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 border-t border-white/10 pt-5 text-sm text-white/60">
                Chaque mission fait l’objet d’une revue de qualité interne et d’un retour d’expérience
                capitalisé — la base de notre propre amélioration continue.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <CTABand
        title="Envie d’en savoir plus sur notre façon de travailler ?"
        description="Échangeons sur votre contexte : nous vous expliquons notre méthodologie, sans engagement."
      />
    </>
  )
}
