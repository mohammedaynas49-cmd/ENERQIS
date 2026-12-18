import { Link } from 'react-router-dom'

/**
 * Logo ENERQIS — wordmark.
 * ENER = vert énergie, Q = orange subtil, IS = bleu nuit (fidèle à l'identité existante).
 */
export function Logo({ className = '', light = false }: { className?: string; light?: boolean }) {
  return (
    <Link
      to="/"
      aria-label="ENERQIS — retour à l'accueil"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span
        aria-hidden
        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl shadow-soft transition-transform duration-300 group-hover:-translate-y-0.5 ${
          light ? 'bg-white/10 ring-1 ring-white/25' : 'bg-navy'
        }`}
      >
        <svg viewBox="0 0 64 64" className="h-6 w-6" aria-hidden>
          <path d="M34 10 L18 36 h11 l-4 18 17-27 H30 l4-17 z" fill="#F2A541" />
          <circle cx="47" cy="45" r="7" fill="none" stroke="#20A67A" strokeWidth="5" />
        </svg>
      </span>
      <span
        className={`text-[1.7rem] font-black leading-none tracking-tight ${light ? 'text-white' : ''}`}
      >
        {!light && <span className="text-vert">ENER</span>}
        {light && <span className="text-vert">ENER</span>}
        <span className="text-soleil">Q</span>
        <span className={light ? 'text-white' : 'text-navy'}>IS</span>
      </span>
    </Link>
  )
}
