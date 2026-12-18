import { useSearchParams } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, ExternalLink, Linkedin, Facebook } from 'lucide-react'
import { PageHero } from '../components/ui/PageHero'
import { Reveal } from '../components/ui/Reveal'
import { ContactForm, type FormType } from '../components/forms/ContactForm'
import { CONTACT, SITE } from '../data/site'

/** Stylised map card (aucune dépendance externe — fonctionne hors ligne). */
function MapCard() {
  return (
    <div className="overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-card">
      <div className="relative h-56 bg-mist" aria-hidden>
        <svg viewBox="0 0 400 220" className="h-full w-full" role="img" aria-label="Carte stylisée de Casablanca">
          <rect width="400" height="220" fill="#F3F6F8" />
          {/* trame de rues */}
          <g stroke="#D7E0E8" strokeWidth="6" strokeLinecap="round">
            <path d="M-10 60 H410" />
            <path d="M-10 140 H410" />
            <path d="M80 -10 V230" />
            <path d="M210 -10 V230" />
            <path d="M320 -10 V230" />
            <path d="M-10 195 L410 95" />
          </g>
          <g stroke="#E8EEF3" strokeWidth="3">
            <path d="M-10 100 H410" />
            <path d="M145 -10 V230" />
            <path d="M265 -10 V230" />
          </g>
          {/* océan */}
          <path d="M0 0 H400 V38 Q300 58 200 44 Q100 30 0 52 Z" fill="#DCEFF4" />
          <text x="24" y="30" fontSize="11" fill="#26A6B8" fontWeight="700" letterSpacing="2">
            OCEAN ATLANTIQUE
          </text>
          {/* repère */}
          <g transform="translate(198 118)">
            <circle r="26" fill="#102B46" opacity="0.12" />
            <circle r="15" fill="#102B46" opacity="0.2" />
            <path
              d="M0 -22 C10 -22 18 -14 18 -4 C18 8 0 24 0 24 C0 24 -18 8 -18 -4 C-18 -14 -10 -22 0 -22 Z"
              fill="#F2A541"
              stroke="#102B46"
              strokeWidth="2.5"
            />
            <circle cy="-4" r="6" fill="#102B46" />
          </g>
          <text x="216" y="112" fontSize="12" fontWeight="900" fill="#102B46">
            ENERQIS
          </text>
          <text x="216" y="128" fontSize="10" fill="#102B46" opacity="0.7">
            Bd Anfa, Casablanca
          </text>
        </svg>
      </div>
      <div className="flex items-center justify-between gap-4 p-5">
        <p className="text-sm text-navy/70">
          {CONTACT.address.line1}, {CONTACT.address.city}
        </p>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(CONTACT.address.mapsQuery)}`}
          target="_blank"
          rel="noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-navy px-4 py-2.5 text-xs font-black uppercase tracking-[0.12em] text-white transition hover:bg-navy-light"
        >
          Itinéraire <ExternalLink size={13} aria-hidden />
        </a>
      </div>
    </div>
  )
}

/** Page contact : formulaire + coordonnées du cabinet. */
export function Contact() {
  const [searchParams] = useSearchParams()
  const rawType = searchParams.get('type')
  const type: FormType = rawType === 'devis' ? 'devis' : rawType === 'formation' ? 'formation' : 'contact'

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          type === 'devis'
            ? 'Demandez votre devis.'
            : 'Parlons de votre projet.'
        }
        description={
          type === 'devis'
            ? 'Décrivez votre besoin : un expert ENERQIS vous recontacte sous 48 heures ouvrées avec une première analyse et un cadrage budgétaire.'
            : "Une question, un projet, un besoin de formation ? Écrivez-nous : la réponse arrive sous 48 heures ouvrées."
        }
        image="/images/contact.jpg"
      />

      <section className="py-16 sm:py-20">
        <div className="container-site grid gap-12 lg:grid-cols-5">
          {/* Formulaire */}
          <Reveal className="lg:col-span-3">
            <div className="rounded-3xl bg-white p-7 shadow-soft ring-1 ring-navy/10 sm:p-9">
              <ContactForm type={type} />
            </div>
          </Reveal>

          {/* Coordonnées */}
          <Reveal delay={0.1} className="space-y-6 lg:col-span-2">
            <div className="rounded-3xl bg-navy p-7 text-white">
              <h2 className="text-lg font-black">Coordonnées du cabinet</h2>
              <ul className="mt-6 space-y-5 text-sm">
                <li className="flex gap-3.5">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-soleil" aria-hidden />
                  <span className="text-white/80">
                    <strong className="block text-white">Adresse</strong>
                    {CONTACT.address.line1}
                    <br />
                    {CONTACT.address.line2}
                    <br />
                    {CONTACT.address.city}, {CONTACT.address.country}
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <Phone size={18} className="mt-0.5 shrink-0 text-soleil" aria-hidden />
                  <span>
                    <strong className="block text-white">Téléphone</strong>
                    <a href={`tel:${CONTACT.phoneHref}`} className="text-white/80 hover:text-white">
                      {CONTACT.phoneDisplay}
                    </a>
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <Mail size={18} className="mt-0.5 shrink-0 text-soleil" aria-hidden />
                  <span>
                    <strong className="block text-white">E-mail</strong>
                    <a href={`mailto:${CONTACT.email}`} className="break-all text-white/80 hover:text-white">
                      {CONTACT.email}
                    </a>
                  </span>
                </li>
                <li className="flex gap-3.5">
                  <Clock size={18} className="mt-0.5 shrink-0 text-soleil" aria-hidden />
                  <span className="text-white/80">
                    <strong className="block text-white">Horaires</strong>
                    {CONTACT.hours}
                  </span>
                </li>
              </ul>

              <div className="mt-7 flex gap-3 border-t border-white/10 pt-6">
                {CONTACT.social.linkedin && (
                  <a
                    href={CONTACT.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-vert"
                  >
                    <Linkedin size={18} aria-hidden />
                  </a>
                )}
                {CONTACT.social.facebook && (
                  <a
                    href={CONTACT.social.facebook}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="Facebook"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition hover:bg-vert"
                  >
                    <Facebook size={18} aria-hidden />
                  </a>
                )}
                <a
                  href={`https://wa.me/${CONTACT.whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-[#25D366] px-5 text-xs font-black uppercase tracking-wider text-white transition hover:opacity-90"
                >
                  WhatsApp
                </a>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex h-10 items-center gap-2 rounded-full bg-white/10 px-5 text-xs font-black uppercase tracking-wider text-white transition hover:bg-white/20"
                >
                  Écrire
                </a>
              </div>
            </div>

            <MapCard />

            <p className="px-2 text-xs leading-relaxed text-navy/50">
              {SITE.name} traite vos données uniquement pour répondre à votre demande, conformément à la
              réglementation applicable. Aucune donnée n’est cédée à des tiers.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
