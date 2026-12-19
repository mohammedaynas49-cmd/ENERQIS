import type { Formation } from './types'

/**
 * Catalogue des formations — modifiable librement.
 * Durées et contenus indicatifs : adapter selon le contexte de chaque client.
 */
export const FORMATIONS: Formation[] = [
  {
    slug: 'iso-45001',
    title: 'Management de la santé et de la sécurité au travail — ISO 45001',
    category: 'ISO',
    duration: '2 jours',
    format: 'Présentiel / intra-entreprise',
    summary:
      "Comprendre, déployer et piloter un système de management SST conforme à l'ISO 45001, de l'analyse des dangers à la préparation de la certification.",
    objectifs: [
      "Maîtriser la structure et les exigences de l'ISO 45001.",
      "Réaliser une analyse des dangers et une évaluation des risques efficaces.",
      "Construire les documents et indicateurs du système SST.",
      "Préparer les audits internes et la revue de direction.",
    ],
    publicCible: [
      'Responsables QHSE & SST',
      'Managers et encadrants',
      'Représentants du personnel / membres du comité SST',
      'Auditeurs internes en devenir',
    ],
    programme: [
      'Contexte de l’ISO 45001, parties prenantes et leadership.',
      'Politique SST, objectifs et planification.',
      'Analyse des dangers & évaluation des risques (ARBRE, matrices).',
      'Maîtrise opérationnelle, consignation, situations d’urgence.',
      'Indicateurs de performance, surveillance et audit interne.',
      'Revue de direction et amélioration continue.',
    ],
  },
  {
    slug: 'iso-9001',
    title: 'Systèmes de management de la qualité — ISO 9001',
    category: 'ISO',
    duration: '2 jours',
    format: 'Présentiel / intra-entreprise',
    summary:
      "Décrypter les exigences de l'ISO 9001:2015 et construire un système de qualité orienté performance, satisfaisant et réellement utilisé par vos équipes.",
    objectifs: [
      "Comprendre la démarche processus et la pensée risque.",
      "Déployer les documents et enregistrements indispensables (et rien de plus).",
      "Piloter la satisfaction client et la performance des processus.",
      "Préparer l'audit de certification.",
    ],
    publicCible: ['Responsables qualité', 'Managers de processus', 'Encadrants', 'Futurs auditeurs internes'],
    programme: [
      'Évolution de la norme et approche processus.',
      'Contexte, leadership et engagement de la direction.',
      'Exigences clients, exigences réglementaires et risques qualité.',
      'Maîtrise des opérations, fournisseurs et traçabilité.',
      'Indicateurs, audit interne et amélioration continue.',
      'Préparation de la revue de direction.',
    ],
  },
  {
    slug: 'iso-14001',
    title: 'Management environnemental — ISO 14001',
    category: 'Environnement',
    duration: '2 jours',
    format: 'Présentiel / intra-entreprise',
    summary:
      "Déployer un système de management environnemental robuste : aspects et impacts, conformité, objectifs et amélioration continue.",
    objectifs: [
      "Identifier les aspects et impacts environnementaux significatifs.",
      "Structurer la conformité réglementaire environnementale.",
      "Construire les objectifs et programmes d'amélioration.",
      "Réussir l'audit interne du système.",
    ],
    publicCible: ['Responsables environnement', 'Responsables QHSE', 'Chefs de site', 'Auditeurs internes'],
    programme: [
      'Exigences de l’ISO 14001:2015 et lecture du contexte.',
      'Aspects environnementaux et évaluation des impacts.',
      'Exigences réglementaires et registre de conformité.',
      'Objectifs, programmes et maîtrise opérationnelle.',
      'Surveillance, mesures, audit interne.',
      'Revue de direction et capitalisation.',
    ],
  },
  {
    slug: 'pmp-pmi',
    title: 'Management de projet — préparation PMP / PMI',
    category: 'Management',
    duration: '3 jours',
    format: 'Présentiel / présentiel + distanciel',
    summary:
      "Maîtriser le cadre PMBOK et les pratiques de gestion de projet pour piloter efficacement et préparer l'examen PMP du PMI.",
    objectifs: [
      "Maîtriser les groupes de processus et les domaines de connaissances.",
      "Construire un plan de projet intégré (WBS, chemin critique, budget).",
      "Gérer les risques, les parties prenantes et les changements.",
      "Se préparer à l'examen PMP (quiz et stratégies de réponse).",
    ],
    publicCible: ['Chefs de projet', 'Directeurs de programme', 'PO / PMO', 'Ingénieurs en évolution de carrière'],
    programme: [
      'Organisation du projet, parties prenantes et cycle de vie.',
      'Périmètre : WBS, exigences, validation.',
      'Délais : planning, chemin crítica, compression.',
      'Coûts : budget, valorisation, pilotage.',
      'Qualité, ressources, communications, achats.',
      'Risques, conformité, clôture et capitalisation.',
    ],
  },
  {
    slug: 'hse-prevention',
    title: 'HSE & prévention des risques professionnels',
    category: 'QHSE',
    duration: '2 jours',
    format: 'Présentiel + terrain',
    summary:
      "Formation opérationnelle à l'identification et au contrôle des risques : outils de prévention, situations concrètes et plan d'action.",
    objectifs: [
      "Identifier les dangers sur situation de travail réelle.",
      "Utiliser les outils d'évaluation des risques.",
      "Structurer un plan de prévention et des consignes efficaces.",
      "Réagir correctement face à une situation dangereuse.",
    ],
    publicCible: ['Encadrants', 'Agents de prévention', 'Membres du comité SST', 'Tous les acteurs de terrain'],
    programme: [
      'Cadre réglementaire et responsabilités.',
      'Dangers, risques et facteurs de risque.',
      'Méthodes d’évaluation (ARBRE, AMDEC, matrices).',
      'Prévention des risques majeurs : hauteur, confiné, électricité, engins.',
      'Culture de sécurité et communication terrain.',
      'Plan d’action personnalisé.',
    ],
  },
  {
    slug: 'audit-interne',
    title: 'Auditeur interne ISO — conduite et exploits',
    category: 'ISO',
    duration: '2 jours',
    format: 'Présentiel / intra-entreprise',
    summary:
      "Former des auditeurs internes capables de planifier, conduire et exploiter un audit conforme aux exigences ISO 19011.",
    objectifs: [
      "Préparer et conduire un audit dans les règles de l'art.",
      "Rédiger des constats d'audit factuels et exploitables.",
      "Suivre les actions correctives jusqu'à leur efficacité.",
      "Développer l'objectivité et l'éthique de l'auditeur.",
    ],
    publicCible: ['Auditeurs internes', 'Responsables qualité/QHSE/environnement', 'Managers de processus'],
    programme: [
      'Principes, critères et programmation des audits.',
      'Préparation : plan, checklist, documents de référence.',
      'Conduite : entretiens, collecte de preuves, ouverture/clôture.',
      'Rédaction du rapport et suivi des actions.',
      'Auto-évaluation du programme d’audit.',
      'Mises en situation filmées / jeux de rôle.',
    ],
  },
  {
    slug: 'efficacite-energetique',
    title: "Efficacité énergétique & audit énergétique",
    category: 'Énergie',
    duration: '2 jours',
    format: 'Présentiel + visite de site',
    summary:
      "Comprendre les gisements d'économies, conduire un audit énergétique et piloter un plan d'actions d'efficacité énergétique.",
    objectifs: [
      "Lire et interpréter une courbe de charge et un bilan énergétique.",
      "Identifier les gisements d'économies par poste de consommation.",
      "Chiffrer les recommandations et prioriser par retour sur investissement.",
      "Piloter un système de management de l'énergie (ISO 50001).",
    ],
    publicCible: ['Responsables énergie & maintenance', 'Directeurs de site', 'Ingénieurs méthodes', 'Responsables HSE'],
    programme: [
      'Cadre réglementaire marocain (Loi 47-09) et enjeux.',
      'Lecture des factures, bilan énergétique, postes de consommation.',
      'Gisements : air comprimé, moteurs, éclairage, HVAC, chaleur fatale.',
      'Photovoltaïque : dimensionnement et rentabilité.',
      'ISO 50001 et pilotage de la performance.',
      'Travaux pratiques sur cas réel.',
    ],
  },
  {
    slug: 'developpement-durable',
    title: 'Développement durable & RSE pour les organisations',
    category: 'Environnement',
    duration: '2 jours',
    format: 'Présentiel / distanciel',
    summary:
      "Structurer une démarche de développement durable : enjeux, ODD, indicateurs, reporting extra-financier et création de valeur partagée.",
    objectifs: [
      "Comprendre le paysage réglementaire et normatif (ODS, ISO 26000, CSRD).",
      "Construire un panel d'indicateurs utiles et collectables.",
      "Relier RSE et stratégie d'entreprise.",
      "Préparer un reporting crédible et auditable.",
    ],
    publicCible: ['Directions générales & RSE', 'Responsables environnement', 'Communications', 'Finance & reporting'],
    programme: [
      'Enjeux : climat, ressources, social, gouvernance.',
      'Cadre : ODS, ISO 26000, normes de reporting.',
      'Matérialité et parties prenantes.',
      'Indicateurs et collecte de données.',
      'Plan d’action RSE et communication de preuve.',
      'Études de cas sectorielles.',
    ],
  },
]

export const getFormation = (slug?: string) => FORMATIONS.find((f) => f.slug === slug)
