import { useEffect, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, CalendarDays, Tag } from 'lucide-react'
import { Reveal } from '../components/ui/Reveal'
import { CTABand } from '../components/ui/CTABand'
import type { Article } from '../data/types'

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })

/** Détail d'un article (contenu administrable via /admin). */
export function ArticleDetail() {
  const { slug } = useParams()
  const [article, setArticle] = useState<Article | null>(null)
  const [status, setStatus] = useState<'loading' | 'ok' | 'notfound'>('loading')

  useEffect(() => {
    setStatus('loading')
    fetch('/api/articles')
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((d: { articles: Article[] }) => {
        const found = d.articles.find((a) => a.slug === slug) ?? null
        setArticle(found)
        setStatus(found ? 'ok' : 'notfound')
      })
      .catch(() => setStatus('notfound'))
  }, [slug])

  if (status === 'loading') {
    return (
      <div className="container-site py-32 text-center text-navy/50" role="status">
        Chargement de l’article…
      </div>
    )
  }
  if (status === 'notfound' || !article) return <Navigate to="/actualites" replace />

  const paragraphs = article.content.split('\n\n').filter(Boolean)

  return (
    <>
      <article className="py-16 sm:py-20">
        <div className="container-site max-w-3xl">
          <Reveal>
            <Link
              to="/actualites"
              className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.14em] text-turquoise-dark transition hover:text-navy"
            >
              <ArrowLeft size={15} aria-hidden /> Toutes les actualités
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-3 text-xs font-black uppercase tracking-wider">
              <span className="flex items-center gap-1.5 rounded-full bg-turquoise/10 px-3.5 py-1.5 text-turquoise-dark">
                <Tag size={13} aria-hidden /> {article.category}
              </span>
              <span className="flex items-center gap-1.5 text-navy/50">
                <CalendarDays size={14} aria-hidden /> {fmtDate(article.date)}
              </span>
            </div>

            <h1 className="mt-5 text-3xl font-black leading-tight sm:text-4xl">{article.title}</h1>
            <p className="mt-5 border-l-4 border-soleil pl-5 text-lg leading-relaxed text-navy/75">
              {article.excerpt}
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-10 space-y-6 text-[1.05rem] leading-[1.8] text-navy/80">
              {paragraphs.map((p, i) => {
                // Lignes numérotées « 1. … » → liste structurée
                if (/^\d+\.\s/.test(p)) {
                  const items = p.split(/\n(?=\d+\.\s)/).map((s) => s.replace(/^\d+\.\s/, ''))
                  return (
                    <ol key={i} className="space-y-3 pl-1">
                      {items.map((item, j) => (
                        <li key={j} className="flex gap-4">
                          <span className="mt-1 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy text-xs font-black text-white">
                            {j + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ol>
                  )
                }
                if (p.startsWith('•')) {
                  return (
                    <ul key={i} className="space-y-2.5">
                      {p.split('\n').map((line, j) => (
                        <li key={j} className="flex items-start gap-3">
                          <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-vert" />
                          {line.replace(/^•\s*/, '')}
                        </li>
                      ))}
                    </ul>
                  )
                }
                return <p key={i}>{p}</p>
              })}
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-14 rounded-3xl bg-mist p-7">
              <h2 className="text-lg font-black">Une question sur ce sujet ?</h2>
              <p className="mt-2 text-sm text-navy/65">
                Nos experts sont à votre disposition pour approfondir le sujet dans le contexte de votre
                organisation.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-navy px-6 py-3 text-xs font-black uppercase tracking-[0.14em] text-white transition hover:bg-navy-light"
                >
                  Échanger avec un expert
                </Link>
                <Link
                  to="/actualites"
                  className="inline-flex items-center gap-2 rounded-full border-2 border-navy/20 px-6 py-3 text-xs font-black uppercase tracking-[0.14em] text-navy transition hover:border-navy"
                >
                  Retour aux publications
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </article>

      <CTABand />
    </>
  )
}
