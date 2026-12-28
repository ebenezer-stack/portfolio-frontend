// Données affichées sur la page d'accueil (stack, à propos, services, projets phares, articles).
// Modifie ces tableaux pour refléter tes vrais projets et articles.

export interface TechItem {
  name: string
  icon: string
  color: string
}

export interface ServiceItem {
  number: string
  icon: string
  title: string
  description: string
  deliverables: string[]
}

export interface FeaturedProject {
  slug: string
  title: string
  category: string
  year: string
  summary: string
  stack: string[]
}

export interface LatestPost {
  slug: string
  title: string
  date: string
  readTime: string
  category: string
  excerpt: string
}

export const techStack: TechItem[] = [
  { name: 'Vue.js', icon: 'i-simple-icons-vuedotjs', color: '#42B883' },
  { name: 'Nuxt', icon: 'i-simple-icons-nuxtdotjs', color: '#00DC82' },
  { name: 'React.js', icon: 'i-simple-icons-react', color: '#149ECA' },
  { name: 'Flutter', icon: 'i-simple-icons-flutter', color: '#027DFD' },
  { name: 'Laravel', icon: 'i-simple-icons-laravel', color: '#FF2D20' },
  { name: 'Node.js', icon: 'i-simple-icons-nodedotjs', color: '#5FA04E' },
  { name: 'TypeScript', icon: 'i-simple-icons-typescript', color: '#3178C6' },
  { name: 'Tailwind CSS', icon: 'i-simple-icons-tailwindcss', color: '#06B6D4' },
  { name: 'MySQL', icon: 'i-simple-icons-mysql', color: '#4479A1' },
  { name: 'PostgreSQL', icon: 'i-simple-icons-postgresql', color: '#4169E1' },
  { name: 'Git', icon: 'i-simple-icons-git', color: '#F05032' },
  { name: 'GitHub', icon: 'i-simple-icons-github', color: 'var(--ui-text-highlighted)' },
  { name: 'Docker', icon: 'i-simple-icons-docker', color: '#2496ED' }
]

export const aboutPreview = {
  eyebrow: 'À propos',
  title: 'Transformer des idées complexes en produits web et mobiles fiables.',
  paragraphs: [
    'Basé à Lomé au Togo, je développe des solutions complètes aussi bien sur le web (Vue, Nuxt, React) que sur mobile avec Flutter, appuyées par des backends solides en Laravel ou Node.js et des bases de données MySQL et PostgreSQL.',
    'Mon approche repose sur un code propre, une architecture pensée pour évoluer et une vraie attention à l\'expérience utilisateur — de la conception jusqu\'au déploiement et au suivi sur GitHub.'
  ],
  metrics: [
    { value: 3, suffix: '+', pad: true, label: 'Années de pratique' },
    { value: 20, suffix: '+', pad: false, label: 'Projets web & mobiles' },
    { value: 100, suffix: '%', pad: false, label: 'Orienté qualité & suivi' }
  ],
  pillars: [
    'Vue.js / Nuxt / React',
    'Mobile Flutter',
    'Laravel & Node.js',
    'MySQL & PostgreSQL',
    'Git, GitHub & Déploiement'
  ]
}

export const services: ServiceItem[] = [
  {
    number: '01',
    icon: 'i-lucide-layout-grid',
    title: 'Développement Web Front-end & Full-Stack',
    description: 'Sites vitrines, plateformes métier et applications web modernes, rapides et bien structurées.',
    deliverables: ['Vue / Nuxt', 'React.js', 'TypeScript & Tailwind']
  },
  {
    number: '02',
    icon: 'i-lucide-smartphone',
    title: 'Applications Mobiles Cross-Platform',
    description: 'Création d\'applications Android et iOS fluides avec une seule base de code maintenable et réactive.',
    deliverables: ['Flutter', 'UI Mobile', 'Intégration API']
  },
  {
    number: '03',
    icon: 'i-lucide-database',
    title: 'Backend, API & Bases de Données',
    description: 'Conception d\'API REST sécurisées, logique métier robuste et modélisation de données performante.',
    deliverables: ['Laravel', 'Node.js', 'MySQL / PostgreSQL']
  },
  {
    number: '04',
    icon: 'i-lucide-git-branch',
    title: 'Workflow, Maintenance & Mise en Ligne',
    description: 'Versionning propre, revues de code, optimisation des performances et déploiement continu fiable.',
    deliverables: ['Git & GitHub', 'Docker', 'Optimisation & Suivi']
  }
]

export const featuredProjects: FeaturedProject[] = [
  {
    slug: 'plateforme-gestion-commerce',
    title: 'Plateforme de Gestion & Suivi Commercial',
    category: 'Application Web',
    year: '2026',
    summary: 'Tableau de bord complet pour la gestion des stocks, commandes et factures avec rôles utilisateurs et rapports.',
    stack: ['Nuxt', 'Laravel', 'PostgreSQL']
  },
  {
    slug: 'application-mobile-services',
    title: 'Application Mobile de Réservation & Suivi Client',
    category: 'Application Mobile',
    year: '2025',
    summary: 'Application Android et iOS fluide avec notifications temps réel, authentification sécurisée et suivi de commandes.',
    stack: ['Flutter', 'Node.js', 'MySQL']
  },
  {
    slug: 'portail-client-react',
    title: 'Portail Web Interactif & Espace Client',
    category: 'Produit Digital',
    year: '2025',
    summary: 'Interface moderne orientée performance avec gestion de profils, recherche rapide et API REST dédiée.',
    stack: ['React.js', 'TypeScript', 'Laravel']
  }
]

export const latestPosts: LatestPost[] = [
  {
    slug: 'structurer-api-laravel-vue',
    title: 'Connecter proprement une API Laravel avec Nuxt ou React',
    date: 'Déc 2026',
    readTime: '5 min',
    category: 'Full-Stack',
    excerpt: 'Authentification, gestion des erreurs et typage des réponses pour un duo front-end / back-end agréable à maintenir.'
  },
  {
    slug: 'demarrer-app-flutter-propre',
    title: 'Structurer une application Flutter prête à évoluer',
    date: 'Nov 2026',
    readTime: '4 min',
    category: 'Mobile',
    excerpt: 'Organisation par fonctionnalités, gestion d\'état claire et bonnes pratiques pour garder un projet mobile fluide.'
  },
  {
    slug: 'mysql-vs-postgresql-choix',
    title: 'MySQL ou PostgreSQL : comment choisir selon son projet',
    date: 'Oct 2026',
    readTime: '6 min',
    category: 'Base de données',
    excerpt: 'Comparaison pragmatique des points forts de chaque SGBD sur des cas concrets en production.'
  }
]
