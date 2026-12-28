// Données de la page À propos (parcours, compétences, principes).
// Modifie ces informations pour refléter exactement ton parcours et tes expériences.

export interface SkillItem {
  name: string
  icon: string
  color: string
}

export interface SkillGroup {
  number: string
  title: string
  subtitle: string
  items: SkillItem[]
}

export interface TimelineEntry {
  period: string
  type: 'Expérience' | 'Formation'
  title: string
  organization: string
  location: string
  description: string
  tags: string[]
}

export interface PrincipleItem {
  number: string
  title: string
  description: string
}

export const aboutStory = {
  headline: [
    'Développeur full-stack,',
    'entre rigueur technique et sens du détail.'
  ],
  lead: 'Je m\'appelle AFANTSAO Komi Ebénezer Aménouvévé. Basé à Lomé au Togo, je conçois des applications web et mobiles complètes, pensées pour être simples à utiliser et solides sur la durée.',
  paragraphs: [
    'Mon parcours m\'a amené à travailler sur l\'ensemble de la chaîne technique : de la maquette et l\'interface utilisateur en Vue, Nuxt ou React, jusqu\'au développement mobile avec Flutter et à la construction d\'API fiables avec Laravel, Node.js, MySQL et PostgreSQL.',
    'Ce que j\'apprécie particulièrement, c\'est de comprendre le besoin réel derrière chaque projet avant d\'écrire la première ligne de code. Un bon produit n\'est pas seulement beau : il charge vite, reste facile à maintenir et répond concrètement au problème des utilisateurs.',
    'Aujourd\'hui, j\'accompagne des entreprises, des équipes produit et des indépendants — au Togo comme à l\'international — sur des missions ponctuelles ou des projets complets de A à Z.'
  ],
  facts: [
    { label: 'Nom complet', value: 'AFANTSAO Komi Ebénezer Aménouvévé' },
    { label: 'Localisation', value: 'Lomé, Togo (UTC+0)' },
    { label: 'Spécialité', value: 'Web, Mobile Flutter & Backend' },
    { label: 'Langues', value: 'Français, Anglais' },
    { label: 'Collaboration', value: 'À distance & sur site' }
  ]
}

export const skillGroups: SkillGroup[] = [
  {
    number: '01',
    title: 'Front-end Web',
    subtitle: 'Interfaces modernes, rapides et accessibles',
    items: [
      { name: 'Vue.js', icon: 'i-simple-icons-vuedotjs', color: '#42B883' },
      { name: 'Nuxt', icon: 'i-simple-icons-nuxtdotjs', color: '#00DC82' },
      { name: 'React.js', icon: 'i-simple-icons-react', color: '#149ECA' },
      { name: 'TypeScript', icon: 'i-simple-icons-typescript', color: '#3178C6' },
      { name: 'Tailwind CSS', icon: 'i-simple-icons-tailwindcss', color: '#06B6D4' }
    ]
  },
  {
    number: '02',
    title: 'Développement Mobile',
    subtitle: 'Applications Android & iOS fluides',
    items: [
      { name: 'Flutter', icon: 'i-simple-icons-flutter', color: '#027DFD' },
      { name: 'Dart', icon: 'i-simple-icons-dart', color: '#0175C2' }
    ]
  },
  {
    number: '03',
    title: 'Backend & Bases de données',
    subtitle: 'API sécurisées et données bien modélisées',
    items: [
      { name: 'Laravel', icon: 'i-simple-icons-laravel', color: '#FF2D20' },
      { name: 'PHP', icon: 'i-simple-icons-php', color: '#777BB4' },
      { name: 'Node.js', icon: 'i-simple-icons-nodedotjs', color: '#5FA04E' },
      { name: 'MySQL', icon: 'i-simple-icons-mysql', color: '#4479A1' },
      { name: 'PostgreSQL', icon: 'i-simple-icons-postgresql', color: '#4169E1' }
    ]
  },
  {
    number: '04',
    title: 'Outils & Workflow',
    subtitle: 'Collaboration, versionning et déploiement',
    items: [
      { name: 'Git', icon: 'i-simple-icons-git', color: '#F05032' },
      { name: 'GitHub', icon: 'i-simple-icons-github', color: 'var(--ui-text-highlighted)' },
      { name: 'Docker', icon: 'i-simple-icons-docker', color: '#2496ED' }
    ]
  }
]

export const timeline: TimelineEntry[] = [
  {
    period: '2024 - Présent',
    type: 'Expérience',
    title: 'Développeur Full-Stack Web & Mobile Indépendant',
    organization: 'Freelance',
    location: 'Lomé, Togo & Remote',
    description: 'Conception et livraison d\'applications web (Vue, Nuxt, React), mobiles (Flutter) et d\'API Laravel / Node.js pour des PME et entrepreneurs.',
    tags: ['Nuxt', 'React.js', 'Flutter', 'Laravel', 'PostgreSQL']
  },
  {
    period: '2023 - 2024',
    type: 'Expérience',
    title: 'Développeur Web & Backend',
    organization: 'Projets & Collaborations Techniques',
    location: 'Lomé, Togo',
    description: 'Développement de plateformes de gestion interne, intégration d\'interfaces responsives, conception de bases MySQL/PostgreSQL et mise en place de workflows GitHub.',
    tags: ['Vue.js', 'Laravel', 'Node.js', 'MySQL', 'GitHub']
  },
  {
    period: '2021 - 2023',
    type: 'Formation',
    title: 'Formation en Génie Logiciel & Développement Web/Mobile',
    organization: 'Parcours Universitaire & Projets Pratiques',
    location: 'Lomé, Togo',
    description: 'Apprentissage approfondi de l\'algorithmique, de l\'architecture logicielle, des bases de données relationnelles et du développement d\'applications modernes.',
    tags: ['Algorithmique', 'SQL', 'Web', 'Mobile']
  }
]

export const principles: PrincipleItem[] = [
  {
    number: '01',
    title: 'Code clair et maintenable',
    description: 'Une structure lisible, typée et documentée pour que le projet puisse évoluer sereinement, même des mois après la livraison.'
  },
  {
    number: '02',
    title: 'Performance dès le départ',
    description: 'Optimisation des requêtes, temps de chargement maîtrisés et interfaces fluides aussi bien sur ordinateur que sur mobile.'
  },
  {
    number: '03',
    title: 'Communication transparente',
    description: 'Des points réguliers, des démos concrètes à chaque étape clé et un accompagnement honnête sur les choix techniques.'
  }
]
