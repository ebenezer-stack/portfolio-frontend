// Liste complète des projets du portfolio (chaque projet possède un UUID unique).
// Modifie ces entrées pour ajouter tes vrais projets, liens et captures.

export type ProjectCategory = 'Full-Stack' | 'Web' | 'Mobile'

export interface ProjectTech {
  name: string
  icon: string
  color: string
}

export interface ProjectItem {
  id: string
  title: string
  category: ProjectCategory
  year: string
  client: string
  role: string
  duration: string
  status: 'En production' | 'Livré' | 'En cours'
  featured?: boolean
  accent: 'primary' | 'secondary'
  summary: string
  description: string
  challenge: string
  solution: string
  highlights: string[]
  stack: ProjectTech[]
  demoUrl?: string
  repoUrl?: string
}

export const projects: ProjectItem[] = [
  {
    id: '8f4e2a91-6c1b-4d7e-9a3f-12b5c8e4d901',
    title: 'Plateforme de Gestion & Suivi Commercial',
    category: 'Full-Stack',
    year: '2026',
    client: 'PME Distribution - Lomé',
    role: 'Développeur Full-Stack',
    duration: '10 semaines',
    status: 'En production',
    featured: true,
    accent: 'primary',
    summary: 'Tableau de bord complet pour la gestion des stocks, commandes et factures avec rôles utilisateurs et rapports en temps réel.',
    description: 'Application web métier conçue pour centraliser les ventes quotidiennes, les mouvements de stock entre plusieurs points de vente et la facturation automatisée avec export PDF.',
    challenge: 'L\'équipe gérait ses stocks et sa facturation sur plusieurs fichiers séparés, ce qui provoquait des écarts d\'inventaire et des retards de suivi chaque fin de mois.',
    solution: 'Conception d\'un front-end réactif en Nuxt + TypeScript adossé à une API Laravel structurée et une base PostgreSQL avec journalisation des mouvements et contrôle d\'accès par rôle.',
    highlights: [
      'Suivi en temps réel des entrées/sorties de stock avec alertes de seuil',
      'Génération instantanée des factures et relevés mensuels en PDF',
      'Gestion fine des permissions (administrateur, gérant, caissier)',
      'Temps de chargement moyen inférieur à 1,2s sur connexion mobile'
    ],
    stack: [
      { name: 'Nuxt', icon: 'i-simple-icons-nuxtdotjs', color: '#00DC82' },
      { name: 'TypeScript', icon: 'i-simple-icons-typescript', color: '#3178C6' },
      { name: 'Laravel', icon: 'i-simple-icons-laravel', color: '#FF2D20' },
      { name: 'PostgreSQL', icon: 'i-simple-icons-postgresql', color: '#4169E1' },
      { name: 'Tailwind CSS', icon: 'i-simple-icons-tailwindcss', color: '#06B6D4' }
    ],
    demoUrl: 'https://exemple-gestion.afantsao.dev',
    repoUrl: 'https://github.com/'
  },
  {
    id: '3b9c7d42-1e8f-4a2b-8c6d-45e7f9a1b202',
    title: 'Application Mobile de Réservation & Suivi Client',
    category: 'Mobile',
    year: '2025',
    client: 'Service de Livraison & Mobilité',
    role: 'Développeur Mobile & Backend',
    duration: '8 semaines',
    status: 'Livré',
    featured: true,
    accent: 'secondary',
    summary: 'Application Android et iOS fluide avec notifications temps réel, authentification sécurisée et suivi de commandes.',
    description: 'Application mobile cross-platform développée avec Flutter permettant aux clients de réserver un service en quelques secondes, suivre l\'avancement étape par étape et consulter leur historique.',
    challenge: 'Offrir une expérience fluide même sur des smartphones d\'entrée de gamme et des connexions instables, tout en synchronisant les statuts côté serveur.',
    solution: 'Architecture Flutter modulaire avec cache local, gestion propre de l\'état et API Node.js + MySQL optimisée pour des échanges légers et fiables.',
    highlights: [
      'Parcours de réservation simplifié en 3 étapes',
      'Mode hors-ligne partiel pour consulter les réservations récentes',
      'Notifications push instantanées à chaque changement de statut',
      'Interface fluide à 60 fps sur Android et iOS'
    ],
    stack: [
      { name: 'Flutter', icon: 'i-simple-icons-flutter', color: '#027DFD' },
      { name: 'Node.js', icon: 'i-simple-icons-nodedotjs', color: '#5FA04E' },
      { name: 'MySQL', icon: 'i-simple-icons-mysql', color: '#4479A1' },
      { name: 'Docker', icon: 'i-simple-icons-docker', color: '#2496ED' }
    ],
    repoUrl: 'https://github.com/'
  },
  {
    id: 'd7a1e563-9b4c-4f8a-b2d1-78c3e6f0a303',
    title: 'Portail Web Interactif & Espace Client',
    category: 'Web',
    year: '2025',
    client: 'Agence Digitale',
    role: 'Développeur Front-end & API',
    duration: '6 semaines',
    status: 'En production',
    featured: true,
    accent: 'primary',
    summary: 'Interface moderne orientée performance avec gestion de profils, recherche rapide et API REST dédiée.',
    description: 'Espace client web développé avec React.js et TypeScript permettant aux utilisateurs de suivre leurs dossiers, échanger des documents et valider des étapes en ligne.',
    challenge: 'Remplacer des échanges dispersés par email par un portail clair, rapide à prendre en main et sécurisé.',
    solution: 'Développement d\'une interface React.js structurée par composants réutilisables, connectée à une API Laravel avec téléversement sécurisé et filtrage instantané.',
    highlights: [
      'Recherche et filtrage instantanés des dossiers et documents',
      'Validation d\'étapes avec historique horodaté',
      'Design system cohérent et entièrement responsive',
      'Déploiement automatisé via GitHub Actions'
    ],
    stack: [
      { name: 'React.js', icon: 'i-simple-icons-react', color: '#149ECA' },
      { name: 'TypeScript', icon: 'i-simple-icons-typescript', color: '#3178C6' },
      { name: 'Laravel', icon: 'i-simple-icons-laravel', color: '#FF2D20' },
      { name: 'MySQL', icon: 'i-simple-icons-mysql', color: '#4479A1' }
    ],
    demoUrl: 'https://exemple-portail.afantsao.dev',
    repoUrl: 'https://github.com/'
  },
  {
    id: 'a2f6c814-3d9e-4c1a-9f5b-90d4a7e2c404',
    title: 'Plateforme d\'Apprentissage & Suivi Étudiant',
    category: 'Full-Stack',
    year: '2025',
    client: 'Centre de Formation - Togo',
    role: 'Développeur Full-Stack',
    duration: '9 semaines',
    status: 'Livré',
    accent: 'secondary',
    summary: 'Portail de cours, suivi des présences, quiz interactifs et espace formateur avec tableaux de bord dédiés.',
    description: 'Outil interne et portail apprenant combinant Vue.js côté interface et Laravel + PostgreSQL côté serveur pour suivre la progression de chaque cohorte.',
    challenge: 'Centraliser les supports de cours, les évaluations et le suivi pédagogique dans une interface accessible sur ordinateur comme sur téléphone.',
    solution: 'Création d\'espaces distincts (étudiant, formateur, administration) avec suivi de progression, quiz chronométrés et exports de notes.',
    highlights: [
      'Suivi de progression individuel et par cohorte',
      'Module de quiz avec correction automatique',
      'Espace formateur pour publier ressources et annonces',
      'Architecture API propre prête pour une future app Flutter'
    ],
    stack: [
      { name: 'Vue.js', icon: 'i-simple-icons-vuedotjs', color: '#42B883' },
      { name: 'Laravel', icon: 'i-simple-icons-laravel', color: '#FF2D20' },
      { name: 'PostgreSQL', icon: 'i-simple-icons-postgresql', color: '#4169E1' },
      { name: 'Tailwind CSS', icon: 'i-simple-icons-tailwindcss', color: '#06B6D4' }
    ],
    repoUrl: 'https://github.com/'
  },
  {
    id: '5e8b1c79-4a2d-4e6f-8b9c-34a1d5f8e505',
    title: 'Compagnon Mobile de Suivi de Dépenses',
    category: 'Mobile',
    year: '2024',
    client: 'Projet Personnel',
    role: 'Conception & Développement',
    duration: '5 semaines',
    status: 'En production',
    accent: 'primary',
    summary: 'Application Flutter minimaliste pour suivre ses budgets mensuels, catégoriser ses dépenses et visualiser ses tendances.',
    description: 'Pensée pour un usage quotidien rapide en quelques secondes, cette application mobile permet d\'enregistrer ses dépenses par catégorie et de suivre ses objectifs mensuels.',
    challenge: 'Rendre la saisie d\'une dépense ultra-rapide (moins de 5 secondes) tout en proposant des synthèses visuelles claires.',
    solution: 'Interface Flutter épurée avec raccourcis par catégorie, stockage local instantané et synchronisation optionnelle via API Node.js.',
    highlights: [
      'Saisie rapide d\'une transaction en deux taps',
      'Catégories personnalisables et plafonds mensuels',
      'Synthèses visuelles claires par semaine et par mois',
      'Sauvegarde cloud sécurisée optionnelle'
    ],
    stack: [
      { name: 'Flutter', icon: 'i-simple-icons-flutter', color: '#027DFD' },
      { name: 'Node.js', icon: 'i-simple-icons-nodedotjs', color: '#5FA04E' },
      { name: 'PostgreSQL', icon: 'i-simple-icons-postgresql', color: '#4169E1' },
      { name: 'GitHub', icon: 'i-simple-icons-github', color: 'var(--ui-text-highlighted)' }
    ],
    repoUrl: 'https://github.com/'
  }
]

export function getProjectById(id: string) {
  return projects.find(project => project.id === id)
}
