/** Types partagés du site ENERQIS */

export type ExpertiseSlug = 'energie' | 'securite' | 'environnement' | 'management'

export interface Expertise {
  slug: ExpertiseSlug
  title: string
  navTitle: string
  tagline: string
  image: string
  intro: string
  enjeux: string[]
  prestations: { title: string; description: string }[]
  methodologie: { title: string; description: string }[]
  referentiels: string[]
  benefices: string[]
}

export interface Service {
  slug: string
  title: string
  description: string
  livrables: string[]
  icon: 'compass' | 'search' | 'badge' | 'graduation' | 'wrench' | 'folder' | 'users'
}

export interface Formation {
  slug: string
  title: string
  category: 'ISO' | 'QHSE' | 'Management' | 'Énergie' | 'Environnement'
  duration: string
  format: string
  summary: string
  objectifs: string[]
  publicCible: string[]
  programme: string[]
}

export interface Reference {
  slug: string
  title: string
  sector: string
  domaine: ExpertiseSlug
  image: string
  mission: string
  probleme: string
  solution: string
  resultats: string[]
  demo: boolean
}

export interface Article {
  id: string
  slug: string
  title: string
  category: string
  date: string
  excerpt: string
  content: string
  /** Sélectionné pour le carrousel « à la une » de l'accueil (choix admin). */
  ticker?: boolean
  /** Image optionnelle (URL ou chemin /images/…) — repli selon la catégorie. */
  image?: string
}
