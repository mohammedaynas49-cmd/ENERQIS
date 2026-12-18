import type { ReactNode } from 'react'

const COLOR_CLASSES: Record<string, string> = {
  vert: 'text-vert',
  soleil: 'text-soleil',
  turquoise: 'text-turquoise',
  white: 'text-white',
  navy: 'text-navy',
}

/**
 * Coloration dynamique des textes éditables.
 * Syntaxe dans les champs admin : {vert}texte{/vert}, {soleil}…{/soleil},
 * {turquoise}…{/turquoise}. Les balises non appariées sont laissées telles quelles.
 */
export function highlight(text: string): ReactNode[] {
  const parts: ReactNode[] = []
  const re = /\{(vert|soleil|turquoise|white|navy)\}([\s\S]*?)\{\/\1\}/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0
  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) parts.push(text.slice(lastIndex, match.index))
    parts.push(
      <span key={`h${key++}`} className={COLOR_CLASSES[match[1]]}>
        {match[2]}
      </span>,
    )
    lastIndex = match.index + match[0].length
  }
  if (lastIndex < text.length) parts.push(text.slice(lastIndex))
  return parts
}
