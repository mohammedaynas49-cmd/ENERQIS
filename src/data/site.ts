/**
 * ============================================================
 *  CONFIGURATION GÉNÉRALE DU SITE ENERQIS
 *  → Toutes les informations du cabinet se modifient ici.
 * ============================================================
 */

export const SITE = {
  name: 'ENERQIS',
  legalName: 'ENERQIS — Conseil, ingénierie & formation',
  /** Titre principal (français) — le slogan anglais n'est qu'une signature secondaire. */
  headline: 'Votre expert de confiance en énergie, sécurité et performance.',
  /** Signature secondaire — affichée en tout petit sous le contenu français. */
  slogan: 'Engineering Energy. Ensuring Safety. Driving Progress.',
  accroche:
    "Des solutions intégrées pour une énergie durable, des environnements de travail sûrs et une performance maîtrisée.",
  description:
    "Cabinet de conseil spécialisé en énergie, santé-sécurité au travail, environnement et management de projet, basé à Casablanca.",
  lang: 'fr',
  locale: 'fr-MA',
} as const

/** Coordonnées du cabinet — à ajuster si nécessaire */
export const CONTACT = {
  email: 'contact.enerqis@gmail.com',
  phoneDisplay: '+212 6 61 65 83 02',
  phoneHref: '+212661658302',
  whatsapp: '212661658302', // format international sans +
  address: {
    line1: '75, Bd Anfa — Angle Rue Clos de Provence',
    line2: '8ème étage, Apt B 103',
    city: 'Casablanca',
    country: 'Maroc',
    mapsQuery: 'Boulevard Anfa, Casablanca, Maroc',
  },
  social: {
    // Renseigner les URLs réelles pour afficher les icônes en pied de page
    linkedin: '',
    facebook: '',
  },
  hours: 'Lun — Ven : 9h00 — 18h00',
} as const

/**
 * CHIFFRES CLÉS — valeurs de démonstration faciles à modifier.
 * ⚠️ Remplacer par les indicateurs réels et vérifiables du cabinet
 *    avant toute mise en ligne (le brief interdit d'inventer de chiffres).
 */
export const STATS = [
  { value: 120, suffix: '+', label: 'Projets accompagnés', note: 'à confirmer' },
  { value: 80, suffix: '+', label: 'Clients accompagnés', note: 'à confirmer' },
  { value: 250, suffix: '+', label: 'Formations réalisées', note: 'à confirmer' },
  { value: 1500, suffix: '+', label: 'Professionnels formés', note: 'à confirmer' },
] as const

export const ENGAGEMENTS = [
  {
    key: 'excellence',
    title: 'Excellence technique',
    description:
      "Des recommandations rigoureuses, appuyées sur les référentiels internationaux et l'expérience terrain de nos consultants.",
  },
  {
    key: 'securite',
    title: 'Sécurité & prévention',
    description:
      "La protection des personnes et des biens au cœur de chaque mission, de l'analyse des dangers à la maîtrise opérationnelle.",
  },
  {
    key: 'innovation',
    title: 'Innovation & durabilité',
    description:
      "Des solutions économes en ressources, durables et adaptées aux enjeux de transition énergétique et de développement durable.",
  },
  {
    key: 'satisfaction',
    title: 'Satisfaction client',
    description:
      "Un accompagnement au plus proche de vos équipes, avec des livrables actionnables et un suivi jusqu'aux résultats.",
  },
] as const

export const APPROCHE = [
  {
    step: '01',
    title: 'Diagnostic & analyse',
    description:
      "Compréhension de votre contexte, relevés sur site, analyse des écarts par rapport aux référentiels applicables.",
  },
  {
    step: '02',
    title: 'Conception des solutions',
    description:
      "Définition d'un plan d'action priorisé, chiffré et réaliste, co-construit avec vos équipes.",
  },
  {
    step: '03',
    title: 'Accompagnement & mise en œuvre',
    description:
      "Déploiement opérationnel, formation des acteurs, appui à la maîtrise d'ouvrage et aux audits de certification.",
  },
  {
    step: '04',
    title: 'Évaluation & amélioration continue',
    description:
      "Mesure des résultats, revue de performance et ajustements pour ancrer les gains dans la durée.",
  },
] as const

export const VALEURS = [
  {
    title: 'Intégrité',
    description: "Indépendance d'avis, transparence sur nos constats et confidentialité de vos données.",
  },
  {
    title: 'Expertise',
    description: 'Des consultants certifiés (PMP, auditeurs ISO, ingénieurs) qui parlent le langage du terrain.',
  },
  {
    title: 'Proximité',
    description: "Un interlocuteur dédié, réactif et présent sur site quand la mission l'exige.",
  },
  {
    title: 'Impact',
    description: 'Nous mesurons notre succès à vos résultats : sécurité renforcée, coûts maîtrisés, performances durables.',
  },
] as const

/** Navigation principale */
export const NAV = [
  { label: 'Actualités', to: '/actualites' },
  { label: 'Accueil', to: '/' },
  { label: 'À propos', to: '/a-propos' },
  { label: 'Expertises', to: '/expertises', dropdown: true },
  { label: 'Services', to: '/services' },
  { label: 'Formation', to: '/formation' },
  { label: 'Références', to: '/references' },
  { label: 'Contact', to: '/contact' },
] as const

export const DOMAINES_INTERET = [
  'Énergie & transition énergétique',
  'Santé, sécurité au travail (QHSE)',
  'Environnement & développement durable',
  'Management de projet',
  'Formation professionnelle',
  'Autre demande',
] as const
