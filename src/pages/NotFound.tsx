import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

/** Page 404. */
export function NotFound() {
  return (
    <section className="flex min-h-[60vh] items-center justify-center bg-mist py-24">
      <div className="container-site text-center">
        <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-navy text-soleil shadow-lift">
          <Compass size={36} aria-hidden />
        </span>
        <p className="mt-8 text-7xl font-black text-navy/15">404</p>
        <h1 className="mt-2 text-3xl font-black">Cette page n’existe pas.</h1>
        <p className="mx-auto mt-4 max-w-md text-navy/65">
          Le lien est peut-être obsolète. Retrouvons le bon chemin ensemble.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link
            to="/"
            className="rounded-full bg-navy px-7 py-3.5 text-sm font-black uppercase tracking-[0.12em] text-white transition hover:bg-navy-light"
          >
            Retour à l’accueil
          </Link>
          <Link
            to="/contact"
            className="rounded-full border-2 border-navy/25 px-7 py-3.5 text-sm font-black uppercase tracking-[0.12em] text-navy transition hover:border-navy"
          >
            Nous contacter
          </Link>
        </div>
      </div>
    </section>
  )
}
