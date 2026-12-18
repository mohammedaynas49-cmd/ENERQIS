import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Clock, Linkedin, Facebook, Check, Send } from 'lucide-react'
import { Logo } from '../Logo'
import { CONTACT, SITE } from '../../data/site'
import { usePages } from '../PagesContext'
import { useTexts } from '../TextsContext'

/** Pied de page complet : coordonnées, plan du site, newsletter, réseaux. */
export function Footer() {
  const { texts: T } = useTexts()
  const { expertises } = usePages()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'ok' | 'error'>('idle')
  const year = new Date().getFullYear()

  async function subscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: 'newsletter', email, website: '' }),
      })
      setStatus(res.ok ? 'ok' : 'error')
      if (res.ok) setEmail('')
    } catch {
      setStatus('error')
    }
  }

  return (
    <footer className="grain-navy text-white">
      <div className="container-site grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12">
        {/* Marque */}
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/75">{T['footer.description']}</p>
          <p
            className="mt-3 max-w-sm text-[0.7rem] font-bold uppercase leading-relaxed tracking-[0.18em] text-white/45"
            lang="en"
          >
            {T['footer.slogan']}
          </p>

          <div className="mt-6 flex gap-3">
            {CONTACT.social.linkedin && (
              <a
                href={CONTACT.social.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-vert"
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
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-vert"
              >
                <Facebook size={18} aria-hidden />
              </a>
            )}
            <a
              href={`https://wa.me/${CONTACT.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              aria-label="WhatsApp"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-vert"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-4.5 w-4.5" aria-hidden>
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
              </svg>
            </a>
          </div>

          {/* Newsletter */}
          <form onSubmit={subscribe} className="mt-8 max-w-sm" noValidate>
            <label htmlFor="nl-email" className="text-xs font-black uppercase tracking-[0.18em] text-white/60">
              Newsletter — actualités & normes ISO
            </label>
            <div className="mt-2 flex overflow-hidden rounded-full bg-white/10 focus-within:bg-white/15">
              <input
                id="nl-email"
                type="email"
                required
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  setStatus('idle')
                }}
                placeholder="votre@email.com"
                className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="S'abonner à la newsletter"
                className="flex items-center gap-2 bg-vert px-5 py-3 text-xs font-black uppercase tracking-wider text-white transition hover:bg-vert-dark"
              >
                {status === 'ok' ? <Check size={16} aria-hidden /> : <Send size={15} aria-hidden />}
              </button>
            </div>
            <p className="mt-2 min-h-4 text-xs" role="status">
              {status === 'ok' && <span className="text-vert">Merci ! Votre inscription est enregistrée.</span>}
              {status === 'error' && <span className="text-soleil">Adresse e-mail invalide, réessayez.</span>}
            </p>
          </form>
        </div>

        {/* Expertises */}
        <nav aria-label="Expertises" className="lg:col-span-2">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-turquoise">Expertises</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {expertises.map((e) => (
              <li key={e.slug}>
                <Link to={`/expertises/${e.slug}`} className="text-white/70 transition hover:text-white">
                  {e.navTitle}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/services" className="text-white/70 transition hover:text-white">
                Tous nos services
              </Link>
            </li>
          </ul>
        </nav>

        {/* Plan du site */}
        <nav aria-label="Plan du site" className="lg:col-span-2">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-turquoise">Navigation</h3>
          <ul className="mt-4 space-y-2.5 text-sm">
            {[
              ['Actualités', '/actualites'],
              ['Accueil', '/'],
              ['À propos', '/a-propos'],
              ['Formation', '/formation'],
              ['Références', '/references'],
              ['Contact', '/contact'],
            ].map(([label, to]) => (
              <li key={to}>
                <Link to={to} className="text-white/70 transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact */}
        <div className="lg:col-span-4">
          <h3 className="text-xs font-black uppercase tracking-[0.2em] text-turquoise">Contact</h3>
          <ul className="mt-4 space-y-4 text-sm text-white/75">
            <li className="flex gap-3">
              <MapPin size={17} className="mt-0.5 shrink-0 text-soleil" aria-hidden />
              <span>
                {CONTACT.address.line1}
                <br />
                {CONTACT.address.line2}
                <br />
                {CONTACT.address.city}, {CONTACT.address.country}
              </span>
            </li>
            <li className="flex gap-3">
              <Phone size={17} className="shrink-0 text-soleil" aria-hidden />
              <a href={`tel:${CONTACT.phoneHref}`} className="transition hover:text-white">
                {CONTACT.phoneDisplay}
              </a>
            </li>
            <li className="flex gap-3">
              <Mail size={17} className="shrink-0 text-soleil" aria-hidden />
              <a href={`mailto:${CONTACT.email}`} className="break-all transition hover:text-white">
                {CONTACT.email}
              </a>
            </li>
            <li className="flex gap-3">
              <Clock size={17} className="shrink-0 text-soleil" aria-hidden />
              <span>{CONTACT.hours}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-site flex flex-col items-center justify-between gap-3 py-6 text-xs text-white/50 sm:flex-row">
          <p>
            © {year} {SITE.name}. Tous droits réservés.
          </p>
          <p className="flex items-center gap-4">
            <Link to="/contact" className="transition hover:text-white">
              Nous écrire
            </Link>
            <span aria-hidden className="h-1 w-1 rounded-full bg-white/30" />
            <Link to="/admin" className="transition hover:text-white">
              Administration
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
