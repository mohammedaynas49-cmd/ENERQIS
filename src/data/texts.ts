import { SITE } from './site'

/**
 * ============================================================
 *  TEXTES ÉDITABLES DEPUIS L'ADMINISTRATION (/admin → Textes)
 *  Valeurs par défaut ici ; les modifications de l'admin sont
 *  stockées dans data/texts.json et priment par-dessus.
 * ============================================================
 */

export const DEFAULT_TEXTS: Record<string, string> = {
  // ——— Accueil · Hero ———
  'home.hero.eyebrow': 'Conseil · Ingénierie · Formation',
  'home.hero.headline': SITE.headline,
  'home.hero.accroche': SITE.accroche,
  'home.hero.slogan': SITE.slogan,
  'home.hero.cta1': 'Découvrir nos expertises',
  'home.hero.cta2': 'Demander un accompagnement',

  // ——— Accueil · Qui sommes-nous ———
  'home.about.title': 'Un cabinet de conseil qui parle le langage du terrain.',
  'home.about.p1':
    "ENERQIS est un cabinet de conseil, d'ingénierie et de formation réuni autour de quatre expertises complémentaires : l'énergie, la santé et la sécurité au travail, l'environnement et le management de projet.",
  'home.about.p2':
    "Notre vision : faire de la performance — énergétique, sécuritaire, environnementale et organisationnelle — un levier de croissance durable pour nos clients, de la PME industrielle au grand comptoir.",
  'home.about.p3':
    "Notre mission : transformer les exigences normatives et réglementaires en dispositifs simples à piloter, mesurables et réellement utilisés par vos équipes.",
  'home.about.promise':
    'Des solutions intégrées, des livrables actionnables et un accompagnement jusqu’aux résultats.',

  // ——— Accueil · Sections ———
  'home.expertises.title': 'Quatre expertises, une même exigence de performance.',
  'home.expertises.desc':
    "Des équipes pluridisciplinaires qui interviennent de l'audit initial jusqu'à la certification et à l'amélioration continue.",
  'home.stats.title': 'La mesure de notre engagement',
  'home.approche.title': 'Un processus en quatre étapes, du diagnostic aux résultats.',
  'home.approche.desc': 'Une méthode éprouvée, transparente et co-construite avec vos équipes.',
  'home.engagements.title': 'Ce sur quoi vous pouvez compter.',
  'home.engagements.desc':
    'Quatre engagements contractuels qui guident chacune de nos missions.',
  'home.news.title': 'Nos dernières publications.',
  'home.news.desc':
    'Normes ISO, réglementation, retours d’expérience : de la lecture utile pour vos équipes.',

  // ——— Appel à l'action (toutes les pages) ———
  'cta.title': 'Vous avez un projet ? Construisons ensemble des solutions durables et performantes.',
  'cta.description':
    "Nos experts vous répondent sous 48 heures ouvrées. Décrivez votre besoin, nous revenons vers vous avec une première analyse.",

  // ——— Pied de page ———
  'footer.description': SITE.description,
  'footer.slogan': SITE.slogan,

  // ——— Pages intérieures (bannières) ———
  'page.about.title':
    "La rigueur d'un cabinet d'ingénierie, la proximité d'une équipe engagée.",
  'page.about.desc': SITE.description,
  'page.expertises.title': 'Quatre domaines pour une performance intégrée.',
  'page.expertises.desc':
    'Énergie, santé-sécurité, environnement et management de projet : des expertises qui se répondent, pour des solutions cohérentes de bout en bout.',
  'page.services.title':
    'Un catalogue de services, une logique unique : vos résultats.',
  'page.services.desc':
    "Du conseil à l'externalisation opérationnelle, choisissez le niveau d'accompagnement adapté à votre besoin — chaque service dispose d'une fiche claire et de livrables identifiés.",
  'page.references.title': 'Des missions concrètes, des résultats mesurés.',
  'page.references.desc':
    "Un aperçu de nos domaines d'intervention. Les projets présentés ci-dessous sont des démonstrations : les références réelles du cabinet seront publiées ici avec son autorisation.",
  'page.formation.title': 'Des formations qui se voient sur le terrain.',
  'page.formation.desc':
    "Catalogue de sessions certifiantes et opérationnelles : normes ISO, QHSE, management de projet, énergie et développement durable — en présentiel, à distance ou en intra-entreprise.",
  'page.actualites.title': 'Le regard ENERQIS sur vos enjeux.',
  'page.actualites.desc':
    "Articles techniques, évolutions réglementaires, normes ISO, conseils pratiques et études de cas — une ressource pensée pour les équipes QHSE, énergie, environnement et projet.",
}

export interface TextField {
  key: string
  label: string
  multiline?: boolean
  lang?: string
}

export interface TextGroup {
  group: string
  fields: TextField[]
}

/** Structure du formulaire d'édition dans /admin. */
export const TEXT_GROUPS: TextGroup[] = [
  {
    group: 'Accueil — Bannière principale',
    fields: [
      { key: 'home.hero.eyebrow', label: 'Surtitre (au-dessus du titre)' },
      { key: 'home.hero.headline', label: 'Titre principal (H1)', multiline: true },
      { key: 'home.hero.accroche', label: "Texte d'accroche", multiline: true },
      { key: 'home.hero.slogan', label: 'Signature anglaise (secondaire)', multiline: true, lang: 'en' },
      { key: 'home.hero.cta1', label: 'Bouton 1' },
      { key: 'home.hero.cta2', label: 'Bouton 2' },
    ],
  },
  {
    group: 'Accueil — Qui sommes-nous',
    fields: [
      { key: 'home.about.title', label: 'Titre de la section', multiline: true },
      { key: 'home.about.p1', label: 'Paragraphe 1', multiline: true },
      { key: 'home.about.p2', label: 'Paragraphe 2 (vision)', multiline: true },
      { key: 'home.about.p3', label: 'Paragraphe 3 (mission)', multiline: true },
      { key: 'home.about.promise', label: 'Encadré « Notre promesse »', multiline: true },
    ],
  },
  {
    group: 'Accueil — Sections',
    fields: [
      { key: 'home.expertises.title', label: 'Titre — Domaines d’expertise', multiline: true },
      { key: 'home.expertises.desc', label: 'Chapô — Domaines d’expertise', multiline: true },
      { key: 'home.stats.title', label: 'Titre — Chiffres clés', multiline: true },
      { key: 'home.approche.title', label: 'Titre — Notre approche', multiline: true },
      { key: 'home.approche.desc', label: 'Chapô — Notre approche', multiline: true },
      { key: 'home.engagements.title', label: 'Titre — Nos engagements', multiline: true },
      { key: 'home.engagements.desc', label: 'Chapô — Nos engagements', multiline: true },
      { key: 'home.news.title', label: 'Titre — Actualités (accueil)', multiline: true },
      { key: 'home.news.desc', label: 'Chapô — Actualités (accueil)', multiline: true },
    ],
  },
  {
    group: 'Appel à l’action (toutes les pages)',
    fields: [
      { key: 'cta.title', label: 'Titre du bandeau CTA', multiline: true },
      { key: 'cta.description', label: 'Texte du bandeau CTA', multiline: true },
    ],
  },
  {
    group: 'Pied de page',
    fields: [
      { key: 'footer.description', label: 'Description (français)', multiline: true },
      { key: 'footer.slogan', label: 'Signature anglaise (secondaire)', lang: 'en' },
    ],
  },
  {
    group: 'Bannières des pages intérieures',
    fields: [
      { key: 'page.about.title', label: 'À propos — Titre', multiline: true },
      { key: 'page.about.desc', label: 'À propos — Chapô', multiline: true },
      { key: 'page.expertises.title', label: 'Expertises — Titre', multiline: true },
      { key: 'page.expertises.desc', label: 'Expertises — Chapô', multiline: true },
      { key: 'page.services.title', label: 'Services — Titre', multiline: true },
      { key: 'page.services.desc', label: 'Services — Chapô', multiline: true },
      { key: 'page.references.title', label: 'Références — Titre', multiline: true },
      { key: 'page.references.desc', label: 'Références — Chapô', multiline: true },
      { key: 'page.formation.title', label: 'Formation — Titre', multiline: true },
      { key: 'page.formation.desc', label: 'Formation — Chapô', multiline: true },
      { key: 'page.actualites.title', label: 'Actualités — Titre', multiline: true },
      { key: 'page.actualites.desc', label: 'Actualités — Chapô', multiline: true },
    ],
  },
]
