/**
 * Articles de départ (seed) — identiques pour le dev local et la production.
 * En production Supabase, ce seed ne sert que de repli tant que l'admin
 * n'a pas enregistré de contenu dans la table site_data.
 */

export const SEED_ARTICLES = [
  {
    id: 'a1',
    slug: 'iso-45001-versions-2018-mise-en-oeuvre',
    title: 'ISO 45001 : comment réussir la mise en œuvre de votre système de management SST',
    category: 'Normes ISO',
    image: '/images/about.jpg',
    date: '2026-11-12',
    ticker: true,
    excerpt:
      "Étapes clés, pièges à éviter et rôle du management dans le déploiement d'un système de management de la santé et de la sécurité au travail conforme à l'ISO 45001.",
    content:
      "La norme ISO 45001 constitue le référentiel international de référence pour les systèmes de management de la santé et de la sécurité au travail. Sa mise en œuvre réussie repose sur plusieurs piliers.\n\n1. L'engagement de la direction : sans implication forte du management, le système reste formel. La politique SST doit être une décision stratégique, suivie d'objectifs mesurables.\n\n2. L'analyse des dangers et l'évaluation des risques : c'est le cœur du système. Méthodes recommandées : ARBRE, AMDEC, matrices de criticité, observations de sécurité. Les résultats doivent piloter les plans d'action.\n\n3. La participation et consultation des travailleurs : l'ISO 45001 est la première norme ISO à rendre cette obligation explicite. Comités SST, enquêtes de sécurité, retours terrain : tout compte.\n\n4. La maîtrise opérationnelle : consignes de travail, permis, formation, contrôle des change (travaux sous-traités, situations d'urgence).\n\n5. La revue de direction et l'amélioration continue : indicateurs de performance (près-accidents, taux de fréquence, actions clôturées) et audit interne.\n\nENERQIS accompagne les organisations de la diagnostic initial jusqu'à la certification, avec un transfert de compétences réel vers vos équipes internes.",
  },
  {
    id: 'a2',
    slug: 'audit-energetique-5-gains-prioritaires',
    title: "Audit énergétique : 5 gains prioritaires souvent négligés dans l'industrie",
    category: 'Énergie',
    image: '/images/expertise-energie.jpg',
    date: '2026-10-28',
    ticker: true,
    excerpt:
      "Compresseurs, éclairage, régimes moteurs, pertes thermiques, pilotage : les postes de consommation où un audit révèle les retours sur investissement les plus rapides.",
    content:
      "Un audit énergétique bien conduit ne se limite pas à remplacer des luminaires. Voici cinq postes où nos missions révèlent régulièrement des gains significatifs.\n\n1. L'air comprimé : jusqu'à 30 % d'énergie gaspillée par des fuites et une surpression inutile. Une campagne de détection de fuites et un réglage de pression sont rentabilisés en quelques mois.\n\n2. Les régimes de moteurs : adapter la vitesse aux besoins réels via des variateurs fréquence offre fréquemment 15 à 40 % d'économie sur les pompes et ventilateurs.\n\n3. L'éclairage : combiner LED, détection de présence et zonage naturel. Le poste « éclairage » pèse encore lourd dans les sites tertiaires.\n\n4. La récupération de chaleur : les compresseurs et fours évacuent une chaleur valorisable pour le chauffage d'eau ou de locaux.\n\n5. Le pilotage énergétique : sans mesure, pas d'amélioration. Sous-comptage par atelier, tableaux de bord, objectifs par ligne de production.\n\nChaque recommandation de nos rapports d'audit est chiffrée : investissement, économie annuelle, délai de retour. Vous décidez avec des ordres de grandeur vérifiables.",
  },
  {
    id: 'a3',
    slug: 'iso-14001-enjeux-2026',
    title: "ISO 14001 : les nouveaux enjeux du management environnemental en 2026",
    category: 'Actualités réglementaires',
    image: '/images/references.jpg',
    date: '2026-10-03',
    ticker: true,
    excerpt:
      "Déchets, empreinte carbone, chaîne de valeur durable : comment la norme ISO 14001 évolue pour intégrer les attentes réglementaires et marché.",
    content:
      "L'ISO 14001 reste le socle du management environnemental, mais le contexte réglementaire évolue vite.\n\nLe Pacte vert européen et sa chaîne de valeur durable (CSRD) obligent désormais de collecter des données environnementales fiables au-delà des murs de l'entreprise. Votre système ISO 14001 doit produire ces données : consommations, déchets, émissions, substance chimique.\n\nPoints de vigilance pour 2026 :\n\n• La pensée lifecycle : l'aspect environnemental doit être évalué sur le cycle de vie complet, y compris fournisseurs et fin de vie des produits.\n\n• La préparation à la circularité : réparation, réemploi, écoconception deviennent des enjeux d'audit.\n\n• La preuve numérique : tableaux de bord, traçabilité des déchets, facteurs d'émission documentés.\n\n• La résilience : la norme ISO 14001:2015 attend des analyses de contexte qui intègrent les risques climatiques.\n\nNos consultants auditeurs vous aident à faire le point (diagnostic écarts) et à intégrer ces exigences sans surcharger votre système.",
  },
  {
    id: 'a4',
    slug: 'pmi-pratiques-pilotage-projet',
    title: "PMP & PMI : 7 bonnes pratiques de pilotage qui changent l’issue de vos projets",
    category: 'Management de projet',
    image: '/images/expertise-management.jpg',
    date: '2026-09-15',
    excerpt:
      "WBS, plan de risques, revues de projet : les pratiques du PMI Book qui structurent réellement le pilotage, illustrées par des cas concrets.",
    content:
      "Le PMBOK Guide offre un cadre ; c'est l'application qui fait la différence. Sept pratiques à systématiser.\n\n1. Décomposer avant de planifier : un WBS complet évite les « zone grise » entre lots et les conflits de périmètre.\n\n2. Une seule source de vérité : planning, risques et suivi dans le même outil, mis à jour par les responsables de lots, pas par le seul chef de projet.\n\n3. Le plan de risques vivant : top 10 des risques revu à chaque comité, avec propriétaires et réponses documentées (évitement, transfert, atténuation, acceptation).\n\n4. Les jalons de décision : séparer les jalons de livrables des jalons de go/no-go.\n\n5. L'analyse des déviations : écart coût-délai-périmètre analysé en cause racine, pas en sanction.\n\n6. Les revues de projet structurées : cap sur le périmètre, les risques, les parties prenantes, la qualité.\n\n7. La capitalisation : un retour d'expérience formalisé après chaque phase majeure.\n\nNos formations PMP préparent à la certification PMI et, surtout, à ces pratiques de terrain.",
  },
  {
    id: 'a5',
    slug: 'habilitation-electrique-chantier',
    title: "Habilitation électrique : ce que dit vraiment la réglementation pour vos chantiers",
    category: 'Sécurité',
    image: '/images/expertise-securite.jpg',
    date: '2026-08-20',
    excerpt:
      "B1V, BC, H1 : décryptage des habilitations, obligations de l'employeur et moyens de vérification sur le terrain.",
    content:
      "L'habilitation électrique est l'un des dispositifs les plus souvent mal maîtrisés lors des contrôles SST.\n\nRappel du cadre : l'habilitation est délivrée par l'employeur (et non par un organisme de formation) sur la base d'une évaluation des compétences. La formation n'est qu'un préalable.\n\nÀ vérifier sur le terrain :\n\n• La correspondance entre les symboles d'habilitation (B1V, BC, H1, E0…) et les tâches réellement confiées.\n\n• La limitation de tension et d'énergie prescrite pour chaque intervention.\n\n• L'actualisation : contrôle périodique, changement de situation (nouvel équipement, nouvelle installation).\n\n• Le suivi des habilitations dans un registre, avec dates et niveaux.\n\nNos missions combinent formation, mise en situation sur vos installations et revue documentaire pour sécuriser réellement vos interventions.",
  },
  {
    id: 'a6',
    slug: 'developpement-durable-indicateurs',
    title: "Développement durable : choisir les indicateurs qui comptent vraiment",
    category: 'Études de cas',
    image: '/images/services.jpg',
    date: '2026-07-30',
    excerpt:
      "RSE, ISO 26000, reporting extra-financier : comment construire un panel d'indicateurs utiles plutôt qu'une liste de chiffres décoratifs.",
    content:
      "Le reporting extra-financier impose aujourd'hui des données fiables, comparables et auditées. Comment choisir ?\n\nLe principe : chaque indicateur doit être lié à un enjeu matériel, avoir un propriétaire, une méthode de collecte et une fréquence de mise à jour. Sinon, il ne survit pas au premier exercice.\n\nUn panel utile combine :\n\n• Des indicateurs d'impact : émissions de gaz à effet de serre (scopes 1-2-3 selon la maturité), consommations d'eau et d'énergie, taux de valorisation des déchets.\n\n• Des indicateurs de performance sociale : taux d'accident, heures de formation, écart salarial, santé au travail.\n\n• Des indicateurs de gouvernance : audit, éthique, chaîne de valeur responsable.\n\n• Des indicateurs métier : part du chiffre d'affaires « vert », projets conformes aux critères environnementaux.\n\nNotre accompagnement démarre par un diagnostic de maturité data, puis construit le tableau de bord de bord avec vos équipes finance et QHSE.",
  },
]
