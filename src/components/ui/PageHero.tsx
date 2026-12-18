import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * Bannière de page intérieure : image + voile bleu nuit + fil d'Ariane.
 */
export function PageHero({
  eyebrow,
  title,
  description,
  image,
  children,
}: {
  eyebrow?: string
  title: ReactNode
  description?: string
  image: string
  children?: ReactNode
}) {
  const reduce = useReducedMotion()
  return (
    <header className="relative isolate overflow-hidden bg-navy">
      <img
        src={image}
        alt=""
        aria-hidden
        className="absolute inset-0 h-full w-full object-cover opacity-35"
        loading="eager"
      />
      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-r from-navy via-navy/90 to-navy/60"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-turquoise/60 to-transparent"
      />
      <div className="container-site relative py-24 sm:py-28 lg:py-32">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          {eyebrow && <span className="eyebrow !text-turquoise">{eyebrow}</span>}
          <h1 className="mt-4 text-4xl font-black text-white sm:text-5xl lg:text-[3.5rem]">{title}</h1>
          {description && (
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{description}</p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </motion.div>
      </div>
    </header>
  )
}
