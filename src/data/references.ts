import type { Reference } from './types'

/**
 * Références & réalisations.
 * ⚠️ PROJETS DE DÉMONSTRATION — clairement identifiés comme tels.
 *    Remplacer par les missions réelles autorisées par le cabinet
 *    avant toute mise en ligne.
 */
export const REFERENCES: Reference[] = [
  {
    slug: 'demo-audit-energetique-industrie-alimentaire',
    title: "Audit énergétique complet d'un site industriel agroalimentaire",
    sector: 'Industrie agroalimentaire',
    domaine: 'energie',
    image: '/images/expertise-energie.jpg',
    mission: 'Audit énergétique niveau 2 et plan de réduction des consommations',
    probleme:
      "Un site multi-processus dont les factures énergétiques progressaient sans visibilité sur les postes de consommation ni sur les régimes de fonctionnement des utilités.",
    solution:
      "Bilan énergétique détaillé, campagne de mesures (air comprimé, froid, étuves, éclairage), analyse des régimes et plan d'actions priorisé par délai de retour sur investissement.",
    resultats: [
      "Identification des principaux gisements d'économies par poste.",
      'Plan d actions à 12 et 36 mois chiffré et arbitré avec la direction.',
      'Mise en place du sous-comptage et du tableau de bord énergétique.',
    ],
    demo: true,
  },
  {
    slug: 'demo-iso-45001-certification-site-logistique',
    title: 'Déploiement ISO 45001 et accompagnement à la certification',
    sector: 'Logistique & entreposage',
    domaine: 'securite',
    image: '/images/expertise-securite.jpg',
    mission: 'Diagnostic, déploiement du système SST et préparation à la certification',
    probleme:
      "Forte sinistralité liée aux manœuvres de levage et à la coactivité sous-traitants, dispositif de prévention peu structuré et attente d'un marqueur de confiance auprès des donneurs d'ordre.",
    solution:
      "Analyse des dangers sur les situations de travail, refonte des procédures de consignation et de circulation, formation des encadrants, indicateurs SST et audits internes successifs.",
    resultats: [
      'Système ISO 45001 documenté, maîtrisé par les équipes internes.',
      "Engagement démontré des encadrants via les revues de direction.",
      'Préparation réussie aux audits de certification.',
    ],
    demo: true,
  },
  {
    slug: 'demo-management-projet-usine-nouvelle',
    title: "Assistance à maîtrise d'ouvrage pour la construction d'une nouvelle unité",
    sector: 'Industrie chimique',
    domaine: 'management',
    image: '/images/expertise-management.jpg',
    mission: 'Cadrage, planification directrice et pilotage des jalons critiques',
    probleme:
      "Projet structurant avec multiples intervenants (bureau d'études, lots techniques, fournisseurs internationaux) et risque identifié de dérive des délais comme des coûts.",
    solution:
      "Charte et WBS, planning directeur avec chemin critique, registre des risques revu en comité mensuel, tableau de bord unique et procédure de gestion des changements.",
    resultats: [
      'Gouvernance projet claire et décisions tracées.',
      'Risques majeurs anticipés avec réponses planifiées.',
      'Clôture de projet avec capitalisation des leçons apprises.',
    ],
    demo: true,
  },
  {
    slug: 'demo-iso-14001-environnement',
    title: 'Système ISO 14001 pour un groupe industriel multi-sites',
    sector: 'Industrie manufacturière',
    domaine: 'environnement',
    image: '/images/expertise-environnement.jpg',
    mission: 'Déploiement du système environnemental et préparation certification',
    probleme:
      "Obligations réglementaires hétérogènes entre sites, gestion des déchets perfectible et demandes croissantes des clients sur la preuve environnementale.",
    solution:
      "Référentiel commun adapté à chaque site, registre de conformité, cartographie des flux de déchets, objectifs par site et programme de formation des référents.",
    resultats: [
      'Référentiel unique et adapté à la réalité de chaque site.',
      'Traçabilité réglementaire fiabilisée.',
      'Données de performance prêtes pour le reporting groupe.',
    ],
    demo: true,
  },
  {
    slug: 'demo-formation-pmp-equipe-pmo',
    title: 'Programme de montée en compétence PMP pour une équipe PMO',
    sector: 'Services & BTP',
    domaine: 'management',
    image: '/images/formation.jpg',
    mission: "Formation certifiante PMP et mise en place d'un processus projet intégré",
    probleme:
      "Chacun pilotait ses projets avec ses propres outils : reporting hétérogène, absence d'une culture commune de pilotage et préparation inégale à la certification PMP.",
    solution:
      "Formation en cohorte sur le cadre PMI, ateliers de mise en pratique sur les projets réels du groupe, puis déploiement d'un processus projet commun (gabarits, comités, indicateurs).",
    resultats: [
      'Langage projet commun partagé par toutes les équipes.',
      'Gamme de gabarits de pilotage déployée.',
      'Parcours de certification individuel lancé.',
    ],
    demo: true,
  },
  {
    slug: 'demo-diagnostic-hse-pme',
    title: 'Diagnostic HSE et plan de prévention pour une PME industrielle',
    sector: 'PME industrielle',
    domaine: 'securite',
    image: '/images/services.jpg',
    mission: "Diagnostic global, plan de prévention et sensibilisation des équipes",
    probleme:
      "Équipe de production en croissance rapide, installations vieillissantes et retour d'expérience d'incendie récent nécessitant une remise à niveau immédiate.",
    solution:
      "Audit complet en une semaine, analyse des dangers par atelier, plan de prévention pluriannuel priorisé, formation de tous les encadrants et exercice d'évacuation accompagné.",
    resultats: [
      "Plan de prévention adopté et budgété par la direction.",
      'Encadrants formés et autonomes sur les outils de prévention.',
      "Exercice d'urgence réalisé avec retour d'expérience formalisé.",
    ],
    demo: true,
  },
]

export const DOMAINES_LABELS: Record<string, string> = {
  energie: 'Énergie',
  securite: 'Santé & sécurité',
  environnement: 'Environnement',
  management: 'Management de projet',
}
