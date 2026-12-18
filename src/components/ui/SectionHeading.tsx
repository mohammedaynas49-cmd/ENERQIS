import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

/** Titre de section standardisé (eyebrow + titre + chapô). */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
  className = '',
}: {
  eyebrow?: string
  title: ReactNode
  description?: ReactNode
  align?: 'center' | 'left'
  light?: boolean
  className?: string
}) {
  const alignCls = align === 'center' ? 'items-center text-center' : 'items-start text-left'
  return (
    <Reveal className={`flex flex-col gap-4 ${alignCls} ${className}`}>
      {eyebrow && (
        <span className={`eyebrow ${light ? '!text-turquoise' : ''}`}>
          {eyebrow && <span className="sr-only">{eyebrow}</span>}
          {eyebrow}
        </span>
      )}
      <h2
        className={`max-w-3xl text-3xl font-black sm:text-4xl lg:text-[2.75rem] ${
          light ? 'text-white' : 'text-navy'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p className={`max-w-2xl text-base leading-relaxed sm:text-lg ${light ? 'text-white/75' : 'text-navy/70'}`}>
          {description}
        </p>
      )}
    </Reveal>
  )
}
