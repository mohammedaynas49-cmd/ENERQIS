import type { Service } from './types'

/** Catalogue des services — modifiable librement. */
export const SERVICES: Service[] = [
  {
    slug: 'conseil-etudes',
    title: 'Conseil & études techniques',
    description:
      "Études de faisabilité, cadrage technique et stratégique, notes de synthèse et recommandations fondées sur les référentiels applicables à votre secteur.",
    livrables: ['Note de cadrage', 'Étude de faisabilité', 'Recommandations chiffrées', 'Plan de mise en œuvre'],
    icon: 'compass',
  },
  {
    slug: 'audit-diagnostic',
    title: 'Audit & diagnostic',
    description:
      "Audits de conformité et de performance (énergétique, HSE, environnemental, qualité), évaluation des écarts et plan d'actions correctives priorisé.",
    livrables: ["Rapport d'audit", 'Matrice des écarts', "Plan d'actions correctives", 'Restitution devant la direction'],
    icon: 'search',
  },
  {
    slug: 'accompagnement-certification',
    title: 'Accompagnement à la certification',
    description:
      "Préparation à la certification ISO 9001, ISO 14001 et ISO 45001 : déploiement du système, audits internes, revue de direction et suivi jusqu'à la certification.",
    livrables: ['Système documenté', 'Audits internes', 'Revue de direction', 'Suivi des non-conformités'],
    icon: 'badge',
  },
  {
    slug: 'formation-professionnelle',
    title: 'Formation professionnelle',
    description:
      "Catalogue de formations certifiantes et opérationnelles : normes ISO, QHSE, management de projet, énergie — en intra-entreprise, présentiel ou à distance.",
    livrables: ['Programme sur mesure', 'Supports pédagogiques', 'Mises en situation', "Attestation de formation"],
    icon: 'graduation',
  },
  {
    slug: 'assistance-technique',
    title: 'Assistance technique',
    description:
      "Appui technique ponctuel ou reconductible : revue de dossiers, analyse de sinistralité, résolution de problèmes d'exploitation et support aux équipes internes.",
    livrables: ['Missions courtes', "Rapport d'expertise", "Plan d'actions techniques", 'Support aux équipes'],
    icon: 'wrench',
  },
  {
    slug: 'management-de-projet',
    title: 'Management de projet',
    description:
      "Prise en charge ou renfort de pilotage de vos projets : cadrage, planification, comités de pilotage, gestion des risques et des changements, clôture et bilan.",
    livrables: ['Charte projet', 'Planning directeur', 'Registre des risques', 'Tableau de bord projet'],
    icon: 'folder',
  },
  {
    slug: 'externalisation-operationnelle',
    title: 'Externalisation & accompagnement opérationnel',
    description:
      "Externalisation de fonctions support (qualité, HSE, énergie, coordination projet) avec des objectifs de résultat et un reporting régulier.",
    livrables: ['Référentiel de mission', 'Indicateurs de résultat', 'Reporting périodique', 'Revue de performance'],
    icon: 'users',
  },
]
