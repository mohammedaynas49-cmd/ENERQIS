import { Phone, ArrowRight } from 'lucide-react'
import { ButtonLink } from './Button'
import { Reveal } from './Reveal'
import { CONTACT } from '../../data/site'
import { useTexts } from '../TextsContext'

/**
 * Bande d'appel à l'action (CTA) — réutilisée sur les pages stratégiques.
 */
export function CTABand({
  title,
  description,
  image = '/images/references.jpg',
}: {
  title?: string
  description?: string
  image?: string
}) {
  const { texts: T } = useTexts()
  const finalTitle = title ?? T['cta.title']
  const finalDescription = description ?? T['cta.description']
  return (
    <section className="relative isolate overflow-hidden bg-navy">
      <img src={image} alt="" aria-hidden className="absolute inset-0 h-full w-full object-cover opacity-25" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy via-navy/95 to-navy/70" />
      <div aria-hidden className="grain-navy absolute inset-0 opacity-40" />
      <div className="container-site relative py-16 sm:py-20">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <Reveal className="max-w-2xl">
            <span className="eyebrow !text-turquoise">Passons à l'action</span>
            <h2 className="mt-4 text-3xl font-black text-white sm:text-4xl">{finalTitle}</h2>
            <p className="mt-4 text-white/75">{finalDescription}</p>
          </Reveal>
          <Reveal delay={0.12} className="flex flex-wrap gap-4">
            <ButtonLink to="/contact?type=devis" variant="accent" size="lg" className="shrink-0">
              Contactez nos experts <ArrowRight size={16} strokeWidth={2.5} aria-hidden />
            </ButtonLink>
            <a
              href={`tel:${CONTACT.phoneHref}`}
              className="inline-flex shrink-0 items-center gap-2 rounded-full border-2 border-white/50 px-8 py-4 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-white hover:text-navy"
            >
              <Phone size={16} strokeWidth={2.5} aria-hidden /> {CONTACT.phoneDisplay}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
