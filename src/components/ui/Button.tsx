import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'

type Variant = 'primary' | 'accent' | 'green' | 'outline' | 'light'
type Size = 'sm' | 'md' | 'lg'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-black tracking-wide transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed select-none'

const variants: Record<Variant, string> = {
  primary: 'bg-navy text-white hover:bg-navy-light shadow-soft hover:shadow-lift',
  accent: 'bg-soleil text-navy hover:bg-soleil-dark hover:text-white shadow-soft hover:shadow-lift',
  green: 'bg-vert text-white hover:bg-vert-dark shadow-soft hover:shadow-lift',
  outline:
    'border-2 border-navy/25 text-navy hover:border-navy hover:bg-navy hover:text-white',
  light: 'border-2 border-white/60 text-white hover:bg-white hover:text-navy',
}

const sizes: Record<Size, string> = {
  sm: 'px-5 py-2 text-xs uppercase tracking-[0.14em]',
  md: 'px-6 py-3 text-sm uppercase tracking-[0.12em]',
  lg: 'px-8 py-4 text-sm uppercase tracking-[0.12em]',
}

function classes(variant: Variant, size: Size, className?: string) {
  return `${base} ${variants[variant]} ${sizes[size]} ${className ?? ''}`
}

/** Bouton-lien interne (react-router) */
export function ButtonLink({
  to,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: {
  to: string
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
} & Omit<React.ComponentProps<typeof Link>, 'to' | 'className' | 'children'>) {
  return (
    <Link to={to} className={classes(variant, size, className)} {...rest}>
      {children}
    </Link>
  )
}

/** Bouton-lien externe */
export function ExternalButtonLink({
  href,
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: {
  href: string
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
} & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href' | 'className' | 'children'>) {
  return (
    <a href={href} className={classes(variant, size, className)} {...rest}>
      {children}
    </a>
  )
}

/** Bouton natif */
export function Button({
  variant = 'primary',
  size = 'md',
  className,
  children,
  ...rest
}: {
  variant?: Variant
  size?: Size
  className?: string
  children: ReactNode
} & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button className={classes(variant, size, className)} {...rest}>
      {children}
    </button>
  )
}
