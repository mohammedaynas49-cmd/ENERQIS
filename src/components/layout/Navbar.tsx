import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X, ArrowRight } from 'lucide-react'
import { Logo } from '../Logo'
import { usePages } from '../PagesContext'
import { NAV } from '../../data/site'

/**
 * Menu principal : fixe au défilement, sous-menu Expertises,
 * bouton « Demander un devis » toujours visible, version mobile.
 */
export function Navbar() {
  const { expertises } = usePages()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const location = useLocation()
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Ferme les menus à chaque changement de page
  useEffect(() => {
    setOpen(false)
    setDropdown(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    setDropdown(true)
  }
  const closeDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
    closeTimer.current = setTimeout(() => setDropdown(false), 180)
  }

  const isExpertiseActive = location.pathname.startsWith('/expertises')

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 glass transition-shadow duration-300 ${
        scrolled || open ? 'shadow-soft' : 'shadow-none border-b border-navy/5'
      }`}
    >
      <div className="container-site flex h-20 items-center justify-between gap-4">
        <Logo />

        {/* Navigation bureau */}
        <nav aria-label="Navigation principale" className="hidden items-center gap-0.5 xl:flex">
          {NAV.map((item) =>
            'dropdown' in item && item.dropdown ? (
              <div
                key={item.to}
                className="relative"
                onMouseEnter={openDropdown}
                onMouseLeave={closeDropdown}
              >
                <NavLink
                  to={item.to}
                  className={`flex items-center gap-1 rounded-full whitespace-nowrap px-3 py-2 text-[0.78rem] font-black uppercase tracking-[0.08em] transition ${
                    isExpertiseActive
                      ? 'text-vert'
                      : 'text-navy hover:text-vert'
                  }`}
                  onClick={() => setDropdown((d) => !d)}
                >
                  {item.label}
                  <ChevronDown
                    size={14}
                    strokeWidth={3}
                    aria-hidden
                    className={`transition-transform duration-200 ${dropdown ? 'rotate-180' : ''}`}
                  />
                </NavLink>
                <div
                  className={`absolute left-0 top-full w-64 origin-top rounded-2xl border border-navy/10 bg-white p-2 shadow-lift transition-all duration-200 ${
                    dropdown ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
                  }`}
                >
                  <Link
                    to="/expertises"
                    className="mb-1 flex items-center justify-between rounded-xl bg-mist px-4 py-3 text-sm font-black text-navy transition hover:bg-navy hover:text-white"
                  >
                    Toutes nos expertises <ArrowRight size={14} aria-hidden />
                  </Link>
                  {expertises.map((e) => (
                    <Link
                      key={e.slug}
                      to={`/expertises/${e.slug}`}
                      className="block rounded-xl px-4 py-3 text-sm font-bold text-navy/80 transition hover:bg-mist hover:text-navy"
                    >
                      {e.navTitle}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-full whitespace-nowrap px-3 py-2 text-[0.78rem] font-black uppercase tracking-[0.08em] transition ${
                    isActive ? 'text-vert' : 'text-navy hover:text-vert'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
          <Link
            to="/contact?type=devis"
            className="ml-2 inline-flex whitespace-nowrap items-center gap-2 rounded-full bg-soleil px-4 py-2.5 text-[0.75rem] font-black uppercase tracking-[0.08em] text-navy shadow-soft transition hover:bg-soleil-dark hover:text-white"
          >
            Demander un devis
          </Link>
        </nav>

        {/* Bascule mobile */}
        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-navy text-white xl:hidden"
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>

      {/* Panneau mobile */}
      <div
        className={`overflow-hidden border-t border-navy/10 bg-white transition-[max-height] duration-300 lg:hidden ${
          open ? 'max-h-[calc(100dvh-5rem)]' : 'max-h-0'
        }`}
      >
        <nav aria-label="Navigation mobile" className="container-site flex flex-col gap-1 py-4">
          {NAV.map((item) =>
            'dropdown' in item && item.dropdown ? (
              <div key={item.to} className="border-b border-navy/5 pb-2">
                <div className="flex items-center justify-between">
                  <NavLink
                    to={item.to}
                    className="flex-1 rounded-xl px-3 py-3 text-sm font-black uppercase tracking-wider text-navy"
                  >
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    aria-label="Afficher les expertises"
                    onClick={() => setDropdown((d) => !d)}
                    className="mr-2 rounded-lg p-2 text-navy"
                  >
                    <ChevronDown
                      size={18}
                      aria-hidden
                      className={`transition-transform ${dropdown ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
                <div className={`grid transition-all ${dropdown ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                  <div className="overflow-hidden pl-4">
                    {expertises.map((e) => (
                      <Link
                        key={e.slug}
                        to={`/expertises/${e.slug}`}
                        className="block rounded-lg px-3 py-2.5 text-sm font-bold text-navy/75"
                      >
                        {e.navTitle}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `rounded-xl px-3 py-3 text-sm font-black uppercase tracking-wider ${
                    isActive ? 'bg-mist text-vert' : 'text-navy'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ),
          )}
          <Link
            to="/contact?type=devis"
            className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-soleil px-6 py-3.5 text-sm font-black uppercase tracking-wider text-navy"
          >
            Demander un devis <ArrowRight size={16} aria-hidden />
          </Link>
        </nav>
      </div>
    </header>
  )
}
