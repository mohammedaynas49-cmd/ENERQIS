import type { Expertise } from './types'

/** Contenu des 4 domaines d'expertise — modifiable librement. */
export const EXPERTISES: Expertise[] = [
  {
    slug: 'energie',
    title: 'Énergie & transition énergétique',
    navTitle: 'Énergie',
    tagline: 'Maîtriser la consommation, accélérer la transition.',
    image: '/images/expertise-energie.jpg',
    intro:
      "ENERQIS accompagne les industriels, collectivités et promoteurs dans la maîtrise de leur énergie : réduction des consommations, valorisation des gisements d'économies, intégration des énergies renouvelables et pilotage de la performance énergétique. Nos missions s'appuient sur des relevés terrain, une analyse rigoureuse et un plan d'action chiffré.",
    enjeux: [
      "Volatilité des prix de l'énergie et pression sur la compétitivité des sites industriels.",
      "Cadre réglementaire marocain en évolution (Loi n° 47-09 relative à l'efficacité énergétique, obligations de reporting et d'accompagnement énergétique).",
      "Objectifs de réduction des émissions de gaz à effet de serre et de développement des énergies renouvelables.",
      "Sobriété, récupération de chaleur et valorisation des gisements d'économies souvent sous-exploités.",
      "Pilotage fin des consommations : sans mesure, pas d'amélioration durable.",
    ],
    prestations: [
      {
        title: 'Efficacité énergétique',
        description:
          "Identification et priorisation des gisements d'économies : compresseurs, moteurs, éclairage, HVAC, pertes thermiques, utilités.",
      },
      {
        title: 'Audit énergétique',
        description:
          "Audits de niveau 1 à 3 selon la norme ISO 50002 : bilan, analyse des postes de consommation, recommandations chiffrées et plan de retour sur investissement.",
      },
      {
        title: 'Énergies renouvelables',
        description:
          "Études de faisabilité solaire photovoltaïque et thermique, dimensionnement, analyse de rentabilité et accompagnement à l'appel d'offres.",
      },
      {
        title: 'Performance énergétique',
        description:
          "Mise en place de systèmes de management de l'énergie (ISO 50001), sous-comptage, tableaux de bord et plans d'amélioration continue.",
      },
      {
        title: 'Transition énergétique',
        description:
          "Feuille de route de décarbonation, scénarios d'évolution du mix, valorisation de la chaleur fatale et stratégie de photovoltaïque sur site.",
      },
    ],
    methodologie: [
      {
        title: 'Relevés & mesure',
        description: "Campagne de mesures sur site, analyse des données de consommation et des régimes de fonctionnement.",
      },
      {
        title: 'Analyse & diagnostic',
        description: "Bilan énergétique, analyse de rendement des équipements, détection des fuites et benchmark interne.",
      },
      {
        title: "Plan d'action chiffré",
        description: "Recommandations priorisées par délai de retour sur investissement, avec coûts et économies estimées.",
      },
      {
        title: 'Suivi des résultats',
        description: "Indicateurs de performance, vérification des économies et boucle d'amélioration continue.",
      },
    ],
    referentiels: [
      'ISO 50001',
      'ISO 50002',
      'ISO 14001',
      'Loi 47-09 (Maroc)',
      'IEC 62446 (solaire)',
      'Guide des bonnes pratiques énergétiques',
    ],
    benefices: [
      'Réduction durable des factures énergétiques.',
      'Investissements priorisés et rentables.',
      'Conformité au cadre réglementaire national.',
      'Amélioration de l’empreinte carbone du site.',
      'Culture de performance énergétique ancrée dans les équipes.',
    ],
  },
  {
    slug: 'securite',
    title: 'Santé, sécurité au travail & prévention des risques',
    navTitle: 'Santé & sécurité',
    tagline: 'Protéger les personnes, sécuriser la production.',
    image: '/images/expertise-securite.jpg',
    intro:
      "La maîtrise des risques professionnels est une exigence de performance autant que de conformité. ENERQIS structure votre démarche SST : analyse des dangers, systèmes de management ISO 45001, plans de prévention, formation des acteurs et accompagnement jusqu'à la certification — avec un ancrage fort dans l'opérationnel.",
    enjeux: [
      "Réduction des accidents du travail et des maladies professionnelles (coût humain, juridique et de production).",
      "Conformité au cadre marocain (Décret n° 2-03-374 relatif à la santé et à la sécurité des travailleurs).",
      "Maîtrise des risques majeurs : espaces confinés, travail en hauteur, consignation, chaud, électricité, engins de levage.",
      "Intégration de la sous-traitance et des situations d'urgence dans le dispositif de prévention.",
      "Passage d'une logique réactive à une logique de prévention et de maîtrise opérationnelle.",
    ],
    prestations: [
      {
        title: 'Systèmes de management ISO 45001',
        description:
          "Diagnostic, déploiement, intégration ISO 9001/14001/45001 et accompagnement jusqu'à la certification par un organisme accrédité.",
      },
      {
        title: 'Évaluation des risques professionnels',
        description:
          "Analyse des dangers et évaluation des risques (ARBRE, AMDEC, matrices de criticité), plans de prévention et fiches de poste.",
      },
      {
        title: 'Audits HSE',
        description:
          "Audits de conformité et de performance, observations de sécurité, revue des dispositifs et plan d'actions correctives priorisé.",
      },
      {
        title: "Plans de prévention & situations d'urgence",
        description:
          "Plans de prévention interentreprises, procédures d'urgence, exercices d'évacuation et gestion de crise.",
      },
      {
        title: 'Formations & sensibilisation',
        description:
          "Formations SST, habilitations, consignation, espaces confinés, encadrants : des sessions opérationnelles et contextualisées.",
      },
      {
        title: 'Accompagnement à la certification',
        description:
          "Préparation aux audits internes et de certification, revue de direction et capitalisation des non-conformités.",
      },
    ],
    methodologie: [
      {
        title: 'Cadrage & diagnostic',
        description: "Analyse du contexte, retour d'expérience, revue réglementaire et priorisation des domaines à risque.",
      },
      {
        title: 'Analyse terrain',
        description: "Visites de site, interviews, observations de sécurité et analyse des situations de travail réelles.",
      },
      {
        title: 'Structuration du dispositif',
        description: "Procédures, plans de prévention, indicateurs et outils adaptés à la taille de votre organisation.",
      },
      {
        title: 'Ancrage & amélioration',
        description: "Formation des acteurs, audits internes, revue de direction et amélioration continue.",
      },
    ],
    referentiels: [
      'ISO 45001',
      'ISO 31000',
      'Décret 2-03-374 (Maroc)',
      'ISO 14001',
      'ISO 9001',
      'Bonnes pratiques ILO-OSH',
    ],
    benefices: [
      'Accidents et incidents en nette réduction.',
      'Conformité démontrée lors des contrôles et audits clients.',
      'Engagement renforcé des équipes et des encadrants.',
      'Maîtrise des risques majeurs et des situations d’urgence.',
      'Certification ISO 45001 obtenue et maintainue.',
    ],
  },
  {
    slug: 'environnement',
    title: 'Environnement & développement durable',
    navTitle: 'Environnement',
    tagline: 'Conformité, empreinte et performance environnementale.',
    image: '/images/expertise-environnement.jpg',
    intro:
      "De la conformité réglementaire au reporting extra-financier, ENERQIS structure votre démarche environnementale : systèmes ISO 14001, études et diagnostics, gestion des déchets, empreinte carbone et feuille de route développement durable — avec des données fiables, collectées et traçables.",
    enjeux: [
      "Conformité à la loi n° 28-00 relative à la gestion des déchets et leur élimination et aux autorisations environnementales.",
      "Exigences croissantes des marchés et des financeurs sur la performance environnementale (due diligence, chaîne de valeur).",
      "Réduction de l'empreinte carbone et préparation du reporting extra-financier.",
      "Gestion des ressources : eau, énergie, matières, circularité.",
      "Anticipation des risques environnementaux et de leur impact sur la continuité d'activité.",
    ],
    prestations: [
      {
        title: 'Management environnemental ISO 14001',
        description:
          "Diagnostic, déploiement et intégration du système, aspects environnementaux, objectifs et plans d'action, préparation à la certification.",
      },
      {
        title: 'Études & diagnostics environnementaux',
        description:
          "Études d'impact, diagnostics réglementaires, bilans de conformité et plans de mise en conformité.",
      },
      {
        title: 'Gestion des déchets',
        description:
          "Cartographie des flux, stratégie de réduction et de valorisation, traçabilité réglementaire et sensibilisation des équipes.",
      },
      {
        title: 'Empreinte carbone',
        description:
          "Calcul des émissions (scopes 1, 2 et 3 selon la maturité), analyse des postes prioritaires et plan de réduction.",
      },
      {
        title: 'Développement durable',
        description:
          "Diagnostic de maturité RSE, contribution aux ODD, indicateurs de performance extra-financière et communication de preuve.",
      },
      {
        title: 'Conformité réglementaire',
        description: "Veille, registres, déclarations et accompagnement lors des inspections et des renouvellements d'autorisations.",
      },
    ],
    methodologie: [
      {
        title: 'Diagnostic de conformité',
        description: "Revue réglementaire, relevés de site et analyse des écarts par rapport aux exigences.",
      },
      {
        title: 'Plan environnemental',
        description: "Priorisation des actions, chiffrage, responsables et échéancier de mise en conformité.",
      },
      {
        title: 'Déploiement',
        description: "Mise en œuvre des procédures, formation des acteurs, mise en place des suivis de performance.",
      },
      {
        title: 'Preuve & amélioration',
        description: "Collecte de données fiables, audits, revue de direction et amélioration continue.",
      },
    ],
    referentiels: ['ISO 14001', 'ISO 14064', 'ISO 26000', 'Loi 28-00 (Maroc)', 'ODS / Agenda 2030', 'GRI (orientation)'],
    benefices: [
      'Conformité réglementaire démontrable.',
      'Données environnementales fiables pour vos reportings.',
      'Réduction des coûts de gestion des déchets et des ressources.',
      'Image de marque renforcée auprès des clients et financeurs.',
      'Anticipation des risques et des évolutions réglementaires.',
    ],
  },
  {
    slug: 'management',
    title: 'Management de projet & accompagnement des organisations',
    navTitle: 'Management de projet',
    tagline: 'Des projets cadrés, pilotés et livrés.',
    image: '/images/expertise-management.jpg',
    intro:
      "ENERQIS structure le pilotage de vos projets et transformations : cadrage, planification, gestion des risques, assistance à maîtrise d'ouvrage et montée en compétence de vos équipes selon les bonnes pratiques PMI et les référentiels ISO de management de projet.",
    enjeux: [
      "Dépassements de budget et de délais liés à un cadrage ou un pilotage insuffisant.",
      "Coordination complexe entre maîtrise d'ouvrage, maîtrise d'œuvre, sous-traitants et directions fonctionnelles.",
      "Transformation numérique et organisationnelle qui doit délivrer des résultats mesurables.",
      "Perte de capital projet : retours d'expérience non capitalisés, compétences non structurées.",
      "Exigences contractuelles et qualité de plus en plus strictes chez les donneurs d'ordre.",
    ],
    prestations: [
      {
        title: 'Gestion de projet PMI/PMP',
        description:
          "Cadrage (charte, WBS), planification intégrée, gestion des coûts, délais, qualité, risques, parties prenantes et communications.",
      },
      {
        title: 'Planification & suivi de projets',
        description: "Baseline, chemin critique, tableau de bord projet, comités de pilotage et reporting de décision.",
      },
      {
        title: 'Gestion des risques',
        description:
          "Identification, analyse qualitative et quantitative, réponses et suivi du registre des risques selon ISO 31000.",
      },
      {
        title: 'Management de la qualité',
        description: "Plan qualité, assurance et contrôle qualité, revues, non-conformités et amélioration continue (ISO 9001).",
      },
      {
        title: 'Assistance à maîtrise d’ouvrage',
        description:
          "Expression du besoin, rédaction des cahiers des charges, analyse des offres, arbitrage et suivi de l'exécution contractuelle.",
      },
      {
        title: 'Formation & accompagnement',
        description: "Formation PMP/PMI, coaching de chefs de projet, mise en place d'outils et de processus projet intégrés.",
      },
    ],
    methodologie: [
      {
        title: 'Cadrage',
        description: "Objectifs, périmètre, parties prenantes, critères de succès et gouvernance du projet.",
      },
      {
        title: 'Planification',
        description: "WBS, planning, chemin critique, budget, risques et plan de communication.",
      },
      {
        title: 'Exécution & pilotage',
        description: "Comités, tableaux de bord, gestion des changements et résolution des blocages.",
      },
      {
        title: 'Clôture & capitalisation',
        description: "Recette, bilan, leçons apprises et transfert vers l'exploitation.",
      },
    ],
    referentiels: ['PMBOK Guide (PMI)', 'ISO 21500', 'ISO 21502', 'ISO 9001', 'ISO 31000', 'PRINCE2 (orientation)'],
    benefices: [
      'Projets livrés dans le périmètre, le budget et les délais.',
      'Risques anticipés plutôt que subis.',
      'Décisions de pilotage fondées sur des données fiables.',
      'Équipes projet autonomes et méthodes partagées.',
      'Capital projet capitalisé d’une mission à l’autre.',
    ],
  },
]

export const getExpertise = (slug?: string) => EXPERTISES.find((e) => e.slug === slug)
