// Traductions complètes du portfolio : Français (fr), Anglais (en) et Chinois simplifié (zh).

export type Locale = 'fr' | 'en' | 'zh'

export interface LocaleMeta {
  code: Locale
  short: string
  name: string
  intl: string
}

export const LOCALES: LocaleMeta[] = [
  { code: 'fr', short: 'FR', name: 'Français', intl: 'fr-FR' },
  { code: 'en', short: 'EN', name: 'English', intl: 'en-US' },
  { code: 'zh', short: '中文', name: '中文', intl: 'zh-CN' }
]

export interface Translations {
  nav: {
    home: string
    projects: string
    about: string
    blog: string
    contact: string
    menu: string
    close: string
    mainAria: string
    mobileAria: string
    langAria: string
  }
  profile: {
    role: string
    country: string
    status: string
    headline: [string, string]
    intro: string
  }
  hero: {
    ctaProjects: string
    ctaContact: string
    ctaCv: string
    portraitHint: string
    dragHint: string
    flipBadge: string
    spinBadge: string
    location: string
    localTime: string
    email: string
    socials: string
  }
  marquee: {
    label: string
    pause: string
    resume: string
    aria: string
  }
  homeAbout: {
    eyebrow: string
    title: string
    link: string
    paragraphs: string[]
    pillars: string[]
    metrics: { value: number, suffix: string, pad: boolean, label: string }[]
  }
  homeServices: {
    eyebrow: string
    title: string
    subtitle: string
    items: {
      number: string
      icon: string
      title: string
      description: string
      deliverables: string[]
    }[]
  }
  homeProjects: {
    eyebrow: string
    title: string
    link: string
  }
  homeBlog: {
    eyebrow: string
    title: string
    link: string
    readMore: string
  }
  homeCta: {
    eyebrow: string
    title: string
    description: string
    ctaPrimary: string
  }
  footer: {
    prompt: string
    cvLink: string
  }
  projectsPage: {
    seoTitle: string
    seoDesc: string
    eyebrow: string
    titleLine1: string
    titleLine2: string
    intro: string
    displayedLabel: string
    periodLabel: string
    all: string
    categories: Record<'Full-Stack' | 'Web' | 'Mobile', string>
    statuses: Record<'En production' | 'Livré' | 'En cours', string>
    viewShowcase: string
    viewIndex: string
    featuredTag: string
    openCaseStudy: string
    viewDetail: string
    tableProject: string
    tableCategory: string
    tableStack: string
    tableYear: string
    backToProjects: string
    liveDemo: string
    sourceCode: string
    metaClient: string
    metaRole: string
    metaDuration: string
    metaId: string
    techStackLabel: string
    overviewEyebrow: string
    challengeEyebrow: string
    solutionEyebrow: string
    highlightsEyebrow: string
    prevProject: string
    nextProject: string
    notFoundEyebrow: string
    notFoundTitle: string
    notFoundText: string
    notFoundBack: string
  }
  aboutPage: {
    seoTitle: string
    eyebrow: string
    headline: [string, string]
    lead: string
    ctaContact: string
    ctaCv: string
    whoEyebrow: string
    paragraphs: string[]
    factsTitle: string
    facts: { label: string, value: string }[]
    skillsEyebrow: string
    skillsTitle: string
    skillsSubtitle: string
    skillGroups: { number: string, title: string, subtitle: string }[]
    timelineEyebrow: string
    timelineTitle: string
    timeline: {
      period: string
      type: string
      title: string
      organization: string
      location: string
      description: string
      tags: string[]
    }[]
    methodEyebrow: string
    methodTitle: string
    principles: { number: string, title: string, description: string }[]
  }
  blogPage: {
    seoTitle: string
    seoDesc: string
    eyebrow: string
    titleLine1: string
    titleLine2: string
    intro: string
    all: string
    categories: Record<'Full-Stack' | 'Mobile' | 'Base de données' | 'Front-end', string>
    searchPlaceholder: string
    emptyTitle: string
    resetFilters: string
    readArticle: string
    backToBlog: string
    readSuffix: string
    tocTitle: string
    authorTitle: string
    prevPost: string
    nextPost: string
    notFoundEyebrow: string
    notFoundTitle: string
    notFoundText: string
  }
  contactPage: {
    seoTitle: string
    eyebrow: string
    titleLine1: string
    titleLine2: string
    intro: string
    directEmail: string
    copyAddress: string
    copiedAddress: string
    locationTitle: string
    currentTime: string
    socialsTitle: string
    needType: string
    projectTypes: string[]
    fullName: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    responseHint: string
    submit: string
    submitting: string
    errorName: string
    errorEmail: string
    errorMessage: string
    successTitle: string
    successTextBefore: string
    successTextMiddle: string
    sendAnother: string
    openMailClient: string
  }
}

export const translations: Record<Locale, Translations> = {
  fr: {
    nav: {
      home: 'Accueil',
      projects: 'Projets',
      about: 'À propos',
      blog: 'Blog',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Fermer',
      mainAria: 'Navigation principale',
      mobileAria: 'Navigation mobile',
      langAria: 'Choisir la langue'
    },
    profile: {
      role: 'Développeur Full-Stack Web & Mobile',
      country: 'Togo',
      status: 'Disponible pour de nouveaux projets',
      headline: [
        'Je conçois des applications web',
        'et mobiles rapides et durables.'
      ],
      intro: 'Je suis AFANTSAO Komi Ebénezer Aménouvévé, développeur full-stack basé à Lomé, Togo. Du front-end (Vue, Nuxt, React) au mobile (Flutter) jusqu\'au back-end (Laravel, Node.js, MySQL, PostgreSQL), j\'accompagne vos projets de l\'idée jusqu\'à la production.'
    },
    hero: {
      ctaProjects: 'Voir mes projets',
      ctaContact: 'Me contacter',
      ctaCv: 'Mon CV',
      portraitHint: 'Portrait 4:5',
      dragHint: 'Glissez, lancez ou cliquez',
      flipBadge: 'Retourner le badge',
      spinBadge: 'Faire tourner le badge',
      location: 'Localisation',
      localTime: 'Heure locale',
      email: 'Email',
      socials: 'Réseaux'
    },
    marquee: {
      label: 'Stack & Outils au quotidien',
      pause: 'Pause',
      resume: 'Reprendre',
      aria: 'Technologies utilisées'
    },
    homeAbout: {
      eyebrow: 'À propos',
      title: 'Transformer des idées complexes en produits web et mobiles fiables.',
      link: 'En savoir plus sur mon parcours',
      paragraphs: [
        'Basé à Lomé au Togo, je développe des solutions complètes aussi bien sur le web (Vue, Nuxt, React) que sur mobile avec Flutter, appuyées par des backends solides en Laravel ou Node.js et des bases de données MySQL et PostgreSQL.',
        'Mon approche repose sur un code propre, une architecture pensée pour évoluer et une vraie attention à l\'expérience utilisateur — de la conception jusqu\'au déploiement et au suivi sur GitHub.'
      ],
      pillars: [
        'Vue.js / Nuxt / React',
        'Mobile Flutter',
        'Laravel & Node.js',
        'MySQL & PostgreSQL',
        'Git, GitHub & Déploiement'
      ],
      metrics: [
        { value: 3, suffix: '+', pad: true, label: 'Années de pratique' },
        { value: 20, suffix: '+', pad: false, label: 'Projets web & mobiles' },
        { value: 100, suffix: '%', pad: false, label: 'Orienté qualité & suivi' }
      ]
    },
    homeServices: {
      eyebrow: 'Services',
      title: 'Comment je peux vous accompagner.',
      subtitle: 'De la réflexion produit jusqu\'à la mise en production, chaque étape est pensée pour durer.',
      items: [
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
    },
    homeProjects: {
      eyebrow: 'Projets sélectionnés',
      title: 'Quelques réalisations récentes.',
      link: 'Voir tous les projets'
    },
    homeBlog: {
      eyebrow: 'Blog',
      title: 'Derniers articles & notes.',
      link: 'Lire tous les articles',
      readMore: 'Lire l\'article'
    },
    homeCta: {
      eyebrow: 'Contact',
      title: 'Un projet web, une app mobile ou une idée à concrétiser ?',
      description: 'Je suis basé à Lomé (Togo) et je travaille aussi bien en local qu\'à distance. Parlons de vos besoins.',
      ctaPrimary: 'Démarrer une discussion'
    },
    footer: {
      prompt: 'Un projet en tête ?',
      cvLink: 'Télécharger mon CV (PDF)'
    },
    projectsPage: {
      seoTitle: 'Projets',
      seoDesc: 'Sélection de projets web, mobiles Flutter et full-stack réalisés avec Vue, Nuxt, React, Laravel et Node.js.',
      eyebrow: 'Travaux sélectionnés',
      titleLine1: 'Des produits conçus',
      titleLine2: 'du prototype à la production.',
      intro: 'Applications web, solutions mobiles Flutter et architectures backend Laravel ou Node.js. Chaque carte ouvre une étude de cas complète.',
      displayedLabel: 'Projets affichés',
      periodLabel: 'Période',
      all: 'Tous',
      categories: { 'Full-Stack': 'Full-Stack', 'Web': 'Web', 'Mobile': 'Mobile' },
      statuses: { 'En production': 'En production', 'Livré': 'Livré', 'En cours': 'En cours' },
      viewShowcase: 'Vitrine',
      viewIndex: 'Index',
      featuredTag: 'Projet à la une',
      openCaseStudy: 'Ouvrir l\'étude de cas',
      viewDetail: 'Voir le détail',
      tableProject: 'Projet & Client',
      tableCategory: 'Catégorie',
      tableStack: 'Stack',
      tableYear: 'Année',
      backToProjects: 'Retour aux projets',
      liveDemo: 'Voir le projet en ligne',
      sourceCode: 'Code source',
      metaClient: 'Client',
      metaRole: 'Rôle',
      metaDuration: 'Durée',
      metaId: 'Identifiant',
      techStackLabel: 'Stack technique',
      overviewEyebrow: 'Présentation',
      challengeEyebrow: 'Le défi',
      solutionEyebrow: 'La solution',
      highlightsEyebrow: 'Points clés & résultats',
      prevProject: 'Projet précédent',
      nextProject: 'Projet suivant',
      notFoundEyebrow: 'Projet introuvable',
      notFoundTitle: 'Aucun projet ne correspond à cet identifiant.',
      notFoundText: 'L\'UUID demandé n\'existe pas ou a été retiré. Vous pouvez parcourir l\'ensemble des réalisations depuis la page projets.',
      notFoundBack: 'Voir tous les projets'
    },
    aboutPage: {
      seoTitle: 'À propos',
      eyebrow: 'À propos',
      headline: ['Développeur full-stack,', 'entre rigueur technique et sens du détail.'],
      lead: 'Je m\'appelle AFANTSAO Komi Ebénezer Aménouvévé. Basé à Lomé au Togo, je conçois des applications web et mobiles complètes, pensées pour être simples à utiliser et solides sur la durée.',
      ctaContact: 'Discuter d\'un projet',
      ctaCv: 'Télécharger mon CV',
      whoEyebrow: 'Qui je suis',
      paragraphs: [
        'Mon parcours m\'a amené à travailler sur l\'ensemble de la chaîne technique : de la maquette et l\'interface utilisateur en Vue, Nuxt ou React, jusqu\'au développement mobile avec Flutter et à la construction d\'API fiables avec Laravel, Node.js, MySQL et PostgreSQL.',
        'Ce que j\'apprécie particulièrement, c\'est de comprendre le besoin réel derrière chaque projet avant d\'écrire la première ligne de code. Un bon produit n\'est pas seulement beau : il charge vite, reste facile à maintenir et répond concrètement au problème des utilisateurs.',
        'Aujourd\'hui, j\'accompagne des entreprises, des équipes produit et des indépendants — au Togo comme à l\'international — sur des missions ponctuelles ou des projets complets de A à Z.'
      ],
      factsTitle: 'Fiche rapide',
      facts: [
        { label: 'Nom complet', value: 'AFANTSAO Komi Ebénezer Aménouvévé' },
        { label: 'Localisation', value: 'Lomé, Togo (UTC+0)' },
        { label: 'Spécialité', value: 'Web, Mobile Flutter & Backend' },
        { label: 'Langues', value: 'Français, Anglais' },
        { label: 'Collaboration', value: 'À distance & sur site' }
      ],
      skillsEyebrow: 'Compétences',
      skillsTitle: 'Mon écosystème technique.',
      skillsSubtitle: 'Les technologies que j\'utilise au quotidien pour livrer des projets web, mobiles et backend complets.',
      skillGroups: [
        { number: '01', title: 'Front-end Web', subtitle: 'Interfaces modernes, rapides et accessibles' },
        { number: '02', title: 'Développement Mobile', subtitle: 'Applications Android & iOS fluides' },
        { number: '03', title: 'Backend & Bases de données', subtitle: 'API sécurisées et données bien modélisées' },
        { number: '04', title: 'Outils & Workflow', subtitle: 'Collaboration, versionning et déploiement' }
      ],
      timelineEyebrow: 'Parcours',
      timelineTitle: 'Expériences & formation.',
      timeline: [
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
      ],
      methodEyebrow: 'Méthode',
      methodTitle: 'Ma façon de travailler.',
      principles: [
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
    },
    blogPage: {
      seoTitle: 'Blog',
      seoDesc: 'Articles techniques, retours d\'expérience et notes sur Vue, Nuxt, React, Flutter, Laravel, Node.js et les bases de données.',
      eyebrow: 'Blog & Notes techniques',
      titleLine1: 'Partager ce que j\'apprends',
      titleLine2: 'sur le terrain.',
      intro: 'Architecture web et mobile, API Laravel & Node.js, bases de données et bonnes pratiques front-end. Des articles courts, concrets et directement applicables.',
      all: 'Tous',
      categories: { 'Full-Stack': 'Full-Stack', 'Mobile': 'Mobile', 'Base de données': 'Base de données', 'Front-end': 'Front-end' },
      searchPlaceholder: 'Rechercher un sujet, une techno...',
      emptyTitle: 'Aucun article ne correspond à votre recherche.',
      resetFilters: 'Réinitialiser les filtres',
      readArticle: 'Lire l\'article',
      backToBlog: 'Retour au blog',
      readSuffix: 'de lecture',
      tocTitle: 'Sommaire',
      authorTitle: 'Auteur',
      prevPost: 'Article précédent',
      nextPost: 'Article suivant',
      notFoundEyebrow: 'Article introuvable',
      notFoundTitle: 'Aucun article ne correspond à cet identifiant.',
      notFoundText: 'L\'UUID demandé n\'existe pas ou l\'article a été déplacé.'
    },
    contactPage: {
      seoTitle: 'Contact',
      eyebrow: 'Contact',
      titleLine1: 'Parlons de votre',
      titleLine2: 'prochain projet.',
      intro: 'Besoin d\'une application web, d\'une app mobile Flutter ou d\'un backend solide ? Envoyez-moi un message avec l\'essentiel de votre besoin, je vous réponds généralement sous 24 heures ouvrées.',
      directEmail: 'Email direct',
      copyAddress: 'Copier l\'adresse',
      copiedAddress: 'Adresse copiée',
      locationTitle: 'Localisation & Heure locale',
      currentTime: 'Heure actuelle',
      socialsTitle: 'Réseaux',
      needType: 'Type de besoin',
      projectTypes: ['Application Web', 'App Mobile Flutter', 'API / Backend', 'Refonte / Audit', 'Autre'],
      fullName: 'Nom complet',
      namePlaceholder: 'Votre nom',
      emailLabel: 'Adresse email',
      emailPlaceholder: 'vous@exemple.com',
      messageLabel: 'Votre message',
      messagePlaceholder: 'Parlez-moi de votre projet, des délais souhaités ou de vos questions...',
      responseHint: 'Réponse habituelle sous 24h ouvrées.',
      submit: 'Envoyer le message',
      submitting: 'Envoi en cours...',
      errorName: 'Veuillez indiquer votre nom.',
      errorEmail: 'Veuillez saisir une adresse email valide.',
      errorMessage: 'Décrivez brièvement votre projet (au moins 15 caractères).',
      successTitle: 'Message bien préparé, merci',
      successTextBefore: 'Votre demande concernant',
      successTextMiddle: 'a bien été enregistrée côté interface. Je reviendrai vers vous rapidement à l\'adresse',
      sendAnother: 'Envoyer un autre message',
      openMailClient: 'Ouvrir dans mon client mail'
    }
  },

  en: {
    nav: {
      home: 'Home',
      projects: 'Projects',
      about: 'About',
      blog: 'Blog',
      contact: 'Contact',
      menu: 'Menu',
      close: 'Close',
      mainAria: 'Main navigation',
      mobileAria: 'Mobile navigation',
      langAria: 'Select language'
    },
    profile: {
      role: 'Full-Stack Web & Mobile Developer',
      country: 'Togo',
      status: 'Available for new projects',
      headline: [
        'I build fast, reliable web',
        'and mobile applications.'
      ],
      intro: 'I am AFANTSAO Komi Ebénezer Aménouvévé, a full-stack developer based in Lomé, Togo. From front-end (Vue, Nuxt, React) and mobile (Flutter) to back-end (Laravel, Node.js, MySQL, PostgreSQL), I take products from idea to production.'
    },
    hero: {
      ctaProjects: 'View my projects',
      ctaContact: 'Get in touch',
      ctaCv: 'Resume / CV',
      portraitHint: 'Portrait 4:5',
      dragHint: 'Drag, toss, or click',
      flipBadge: 'Flip badge',
      spinBadge: 'Spin badge',
      location: 'Location',
      localTime: 'Local time',
      email: 'Email',
      socials: 'Socials'
    },
    marquee: {
      label: 'Daily Stack & Tools',
      pause: 'Pause',
      resume: 'Resume',
      aria: 'Technologies used'
    },
    homeAbout: {
      eyebrow: 'About',
      title: 'Turning complex ideas into clear, dependable web and mobile products.',
      link: 'More about my background',
      paragraphs: [
        'Based in Lomé, Togo, I build end-to-end digital products across web (Vue, Nuxt, React) and mobile (Flutter), backed by solid Laravel or Node.js APIs and MySQL or PostgreSQL databases.',
        'My focus is clean code, maintainable architecture, and thoughtful user experience — from initial planning all the way to deployment and GitHub workflows.'
      ],
      pillars: [
        'Vue.js / Nuxt / React',
        'Flutter Mobile',
        'Laravel & Node.js',
        'MySQL & PostgreSQL',
        'Git, GitHub & Deployment'
      ],
      metrics: [
        { value: 3, suffix: '+', pad: true, label: 'Years of practice' },
        { value: 20, suffix: '+', pad: false, label: 'Web & mobile projects' },
        { value: 100, suffix: '%', pad: false, label: 'Quality & follow-up' }
      ]
    },
    homeServices: {
      eyebrow: 'Services',
      title: 'How I can help you.',
      subtitle: 'From product thinking to production launch, every step is built to last.',
      items: [
        {
          number: '01',
          icon: 'i-lucide-layout-grid',
          title: 'Front-end & Full-Stack Web Development',
          description: 'Modern, fast, and well-structured business platforms, web apps, and editorial websites.',
          deliverables: ['Vue / Nuxt', 'React.js', 'TypeScript & Tailwind']
        },
        {
          number: '02',
          icon: 'i-lucide-smartphone',
          title: 'Cross-Platform Mobile Apps',
          description: 'Smooth Android and iOS apps built from a single maintainable and responsive codebase.',
          deliverables: ['Flutter', 'Mobile UI', 'API Integration']
        },
        {
          number: '03',
          icon: 'i-lucide-database',
          title: 'Backend, APIs & Databases',
          description: 'Secure REST APIs, clean business logic, and well-indexed relational data modeling.',
          deliverables: ['Laravel', 'Node.js', 'MySQL / PostgreSQL']
        },
        {
          number: '04',
          icon: 'i-lucide-git-branch',
          title: 'Workflow, Maintenance & Deployment',
          description: 'Clean version control, code reviews, performance optimization, and reliable delivery.',
          deliverables: ['Git & GitHub', 'Docker', 'Optimization & Support']
        }
      ]
    },
    homeProjects: {
      eyebrow: 'Selected Projects',
      title: 'Recent work.',
      link: 'View all projects'
    },
    homeBlog: {
      eyebrow: 'Blog',
      title: 'Latest articles & notes.',
      link: 'Read all articles',
      readMore: 'Read article'
    },
    homeCta: {
      eyebrow: 'Contact',
      title: 'Have a web project, mobile app, or idea to bring to life?',
      description: 'I am based in Lomé (Togo) and collaborate both locally and remotely. Let\'s discuss your goals.',
      ctaPrimary: 'Start a conversation'
    },
    footer: {
      prompt: 'Have a project in mind?',
      cvLink: 'Download Resume (PDF)'
    },
    projectsPage: {
      seoTitle: 'Projects',
      seoDesc: 'Selected web, Flutter mobile, and full-stack projects built with Vue, Nuxt, React, Laravel, and Node.js.',
      eyebrow: 'Selected Work',
      titleLine1: 'Products built',
      titleLine2: 'from prototype to production.',
      intro: 'Web applications, Flutter mobile apps, and Laravel or Node.js backends. Click any project to open the full case study.',
      displayedLabel: 'Projects shown',
      periodLabel: 'Period',
      all: 'All',
      categories: { 'Full-Stack': 'Full-Stack', 'Web': 'Web', 'Mobile': 'Mobile' },
      statuses: { 'En production': 'In production', 'Livré': 'Delivered', 'En cours': 'In progress' },
      viewShowcase: 'Showcase',
      viewIndex: 'Index',
      featuredTag: 'Featured project',
      openCaseStudy: 'Open case study',
      viewDetail: 'View details',
      tableProject: 'Project & Client',
      tableCategory: 'Category',
      tableStack: 'Stack',
      tableYear: 'Year',
      backToProjects: 'Back to projects',
      liveDemo: 'Live project',
      sourceCode: 'Source code',
      metaClient: 'Client',
      metaRole: 'Role',
      metaDuration: 'Duration',
      metaId: 'Identifier',
      techStackLabel: 'Tech stack',
      overviewEyebrow: 'Overview',
      challengeEyebrow: 'The challenge',
      solutionEyebrow: 'The solution',
      highlightsEyebrow: 'Key highlights & outcomes',
      prevProject: 'Previous project',
      nextProject: 'Next project',
      notFoundEyebrow: 'Project not found',
      notFoundTitle: 'No project matches this identifier.',
      notFoundText: 'The requested UUID does not exist or has been removed. You can browse all work from the projects page.',
      notFoundBack: 'View all projects'
    },
    aboutPage: {
      seoTitle: 'About',
      eyebrow: 'About',
      headline: ['Full-stack developer,', 'balancing engineering rigor and craft.'],
      lead: 'My name is AFANTSAO Komi Ebénezer Aménouvévé. Based in Lomé, Togo, I build complete web and mobile applications designed to be intuitive and built to last.',
      ctaContact: 'Discuss a project',
      ctaCv: 'Download resume',
      whoEyebrow: 'Who I am',
      paragraphs: [
        'My work spans the entire stack: from clean UI engineering with Vue, Nuxt, or React, to cross-platform mobile apps with Flutter and reliable APIs powered by Laravel, Node.js, MySQL, and PostgreSQL.',
        'What I enjoy most is understanding the real business problem before writing the first line of code. A great product is not only well designed — it loads fast, stays maintainable, and genuinely helps its users.',
        'Today, I partner with businesses, product teams, and founders — in Togo and internationally — on targeted missions or end-to-end builds.'
      ],
      factsTitle: 'Quick facts',
      facts: [
        { label: 'Full name', value: 'AFANTSAO Komi Ebénezer Aménouvévé' },
        { label: 'Location', value: 'Lomé, Togo (UTC+0)' },
        { label: 'Focus', value: 'Web, Flutter Mobile & Backend' },
        { label: 'Languages', value: 'French, English' },
        { label: 'Availability', value: 'Remote & on-site' }
      ],
      skillsEyebrow: 'Skills',
      skillsTitle: 'My technical ecosystem.',
      skillsSubtitle: 'The tools and frameworks I use every day to ship web, mobile, and backend systems.',
      skillGroups: [
        { number: '01', title: 'Web Front-end', subtitle: 'Modern, fast, and accessible interfaces' },
        { number: '02', title: 'Mobile Development', subtitle: 'Smooth Android & iOS applications' },
        { number: '03', title: 'Backend & Databases', subtitle: 'Secure APIs and solid data modeling' },
        { number: '04', title: 'Tools & Workflow', subtitle: 'Collaboration, version control, and shipping' }
      ],
      timelineEyebrow: 'Background',
      timelineTitle: 'Experience & education.',
      timeline: [
        {
          period: '2024 - Present',
          type: 'Experience',
          title: 'Independent Full-Stack Web & Mobile Developer',
          organization: 'Freelance',
          location: 'Lomé, Togo & Remote',
          description: 'Designing and shipping web apps (Vue, Nuxt, React), mobile apps (Flutter), and Laravel / Node.js APIs for SMBs and founders.',
          tags: ['Nuxt', 'React.js', 'Flutter', 'Laravel', 'PostgreSQL']
        },
        {
          period: '2023 - 2024',
          type: 'Experience',
          title: 'Web & Backend Developer',
          organization: 'Technical Projects & Collaborations',
          location: 'Lomé, Togo',
          description: 'Built internal management platforms, responsive interfaces, MySQL/PostgreSQL schemas, and structured GitHub workflows.',
          tags: ['Vue.js', 'Laravel', 'Node.js', 'MySQL', 'GitHub']
        },
        {
          period: '2021 - 2023',
          type: 'Education',
          title: 'Software Engineering & Web/Mobile Development',
          organization: 'University Studies & Practical Projects',
          location: 'Lomé, Togo',
          description: 'Focused on algorithms, software architecture, relational databases, and modern web and mobile development.',
          tags: ['Algorithms', 'SQL', 'Web', 'Mobile']
        }
      ],
      methodEyebrow: 'Process',
      methodTitle: 'How I work.',
      principles: [
        {
          number: '01',
          title: 'Clean, maintainable code',
          description: 'Readable, typed, and well-structured codebases so products can evolve smoothly long after launch.'
        },
        {
          number: '02',
          title: 'Performance from day one',
          description: 'Optimized queries, fast load times, and responsive interfaces across desktop and mobile networks.'
        },
        {
          number: '03',
          title: 'Transparent communication',
          description: 'Regular updates, concrete demos at every milestone, and honest guidance on technical trade-offs.'
        }
      ]
    },
    blogPage: {
      seoTitle: 'Blog',
      seoDesc: 'Technical articles and field notes on Vue, Nuxt, React, Flutter, Laravel, Node.js, and databases.',
      eyebrow: 'Blog & Technical Notes',
      titleLine1: 'Sharing what I learn',
      titleLine2: 'building real software.',
      intro: 'Web and mobile architecture, Laravel & Node.js APIs, databases, and front-end craft. Concise, practical notes.',
      all: 'All',
      categories: { 'Full-Stack': 'Full-Stack', 'Mobile': 'Mobile', 'Base de données': 'Databases', 'Front-end': 'Front-end' },
      searchPlaceholder: 'Search a topic or technology...',
      emptyTitle: 'No article matches your search.',
      resetFilters: 'Reset filters',
      readArticle: 'Read article',
      backToBlog: 'Back to blog',
      readSuffix: 'read',
      tocTitle: 'Contents',
      authorTitle: 'Author',
      prevPost: 'Previous article',
      nextPost: 'Next article',
      notFoundEyebrow: 'Article not found',
      notFoundTitle: 'No article matches this identifier.',
      notFoundText: 'The requested UUID does not exist or has been moved.'
    },
    contactPage: {
      seoTitle: 'Contact',
      eyebrow: 'Contact',
      titleLine1: 'Let\'s talk about your',
      titleLine2: 'next project.',
      intro: 'Need a web app, a Flutter mobile app, or a reliable backend? Send me a quick summary of your goals — I usually reply within 24 business hours.',
      directEmail: 'Direct email',
      copyAddress: 'Copy address',
      copiedAddress: 'Address copied',
      locationTitle: 'Location & Local Time',
      currentTime: 'Current time',
      socialsTitle: 'Socials',
      needType: 'Project type',
      projectTypes: ['Web Application', 'Flutter Mobile App', 'API / Backend', 'Redesign / Audit', 'Other'],
      fullName: 'Full name',
      namePlaceholder: 'Your name',
      emailLabel: 'Email address',
      emailPlaceholder: 'you@example.com',
      messageLabel: 'Your message',
      messagePlaceholder: 'Tell me about your project, timeline, or questions...',
      responseHint: 'Typical reply within 24 business hours.',
      submit: 'Send message',
      submitting: 'Sending...',
      errorName: 'Please enter your name.',
      errorEmail: 'Please enter a valid email address.',
      errorMessage: 'Please briefly describe your project (at least 15 characters).',
      successTitle: 'Message ready, thank you',
      successTextBefore: 'Your inquiry about',
      successTextMiddle: 'has been recorded on the interface. I will get back to you soon at',
      sendAnother: 'Send another message',
      openMailClient: 'Open in email app'
    }
  },

  zh: {
    nav: {
      home: '首页',
      projects: '项目',
      about: '关于',
      blog: '博客',
      contact: '联系',
      menu: '菜单',
      close: '关闭',
      mainAria: '主导航',
      mobileAria: '移动端导航',
      langAria: '切换语言'
    },
    profile: {
      role: '全栈 Web 与移动端开发工程师',
      country: '多哥',
      status: '可承接新项目与合作',
      headline: [
        '打造高效、可靠且持久的',
        'Web 与移动应用体验。'
      ],
      intro: '我是 AFANTSAO Komi Ebénezer Aménouvévé，常驻多哥洛美的全栈开发工程师。涵盖前端（Vue、Nuxt、React）、移动端（Flutter）以及后端与数据库（Laravel、Node.js、MySQL、PostgreSQL），陪伴项目从构想到正式上线。'
    },
    hero: {
      ctaProjects: '查看我的项目',
      ctaContact: '联系我',
      ctaCv: '个人简历',
      portraitHint: '肖像 4:5',
      dragHint: '拖动、轻抛或点击翻转',
      flipBadge: '翻转工牌',
      spinBadge: '旋转工牌',
      location: '所在地',
      localTime: '当地时间',
      email: '邮箱',
      socials: '社交链接'
    },
    marquee: {
      label: '日常技术栈与工具',
      pause: '暂停',
      resume: '继续',
      aria: '使用的技术栈'
    },
    homeAbout: {
      eyebrow: '关于我',
      title: '将复杂需求转化为清晰可靠的 Web 与移动产品。',
      link: '了解更多关于我的经历',
      paragraphs: [
        '我常驻多哥洛美，专注于开发完整的 Web（Vue、Nuxt、React）与 Flutter 移动应用，并搭配稳健的 Laravel / Node.js 后端架构及 MySQL、PostgreSQL 数据库。',
        '我注重代码整洁、可扩展的架构设计与流畅的用户体验——从前期规划到部署上线与 GitHub 协作流程，每一步都力求扎实可靠。'
      ],
      pillars: [
        'Vue.js / Nuxt / React',
        'Flutter 移动开发',
        'Laravel & Node.js',
        'MySQL & PostgreSQL',
        'Git、GitHub 与部署'
      ],
      metrics: [
        { value: 3, suffix: '+', pad: true, label: '年开发实践' },
        { value: 20, suffix: '+', pad: false, label: 'Web 与移动项目' },
        { value: 100, suffix: '%', pad: false, label: '注重品质与跟进' }
      ]
    },
    homeServices: {
      eyebrow: '服务内容',
      title: '我能为您提供的支持。',
      subtitle: '从产品梳理到正式上线，每个环节都着眼于长期可维护性。',
      items: [
        {
          number: '01',
          icon: 'i-lucide-layout-grid',
          title: 'Web 前端与全栈开发',
          description: '构建现代、快速且结构清晰的企业官网、业务平台与 Web 应用。',
          deliverables: ['Vue / Nuxt', 'React.js', 'TypeScript & Tailwind']
        },
        {
          number: '02',
          icon: 'i-lucide-smartphone',
          title: '跨平台移动应用开发',
          description: '使用单一代码库打造流畅的 Android 与 iOS 应用，兼顾性能与维护效率。',
          deliverables: ['Flutter', '移动端界面', 'API 对接']
        },
        {
          number: '03',
          icon: 'i-lucide-database',
          title: '后端、API 与数据库设计',
          description: '设计安全的 REST API、清晰的业务逻辑与高性能关系型数据结构。',
          deliverables: ['Laravel', 'Node.js', 'MySQL / PostgreSQL']
        },
        {
          number: '04',
          icon: 'i-lucide-git-branch',
          title: '工程流程、维护与部署',
          description: '规范的版本管理、代码审查、性能优化与稳定可靠的持续交付。',
          deliverables: ['Git & GitHub', 'Docker', '性能优化与支持']
        }
      ]
    },
    homeProjects: {
      eyebrow: '精选项目',
      title: '近期代表作品。',
      link: '查看全部项目'
    },
    homeBlog: {
      eyebrow: '博客',
      title: '最新文章与技术笔记。',
      link: '阅读全部文章',
      readMore: '阅读全文'
    },
    homeCta: {
      eyebrow: '联系',
      title: '有 Web 项目、移动应用或产品想法需要落地？',
      description: '我常驻多哥洛美，支持本地及远程合作。欢迎随时聊聊您的需求。',
      ctaPrimary: '开始沟通'
    },
    footer: {
      prompt: '有项目想要合作？',
      cvLink: '下载简历 (PDF)'
    },
    projectsPage: {
      seoTitle: '项目',
      seoDesc: '使用 Vue、Nuxt、React、Flutter、Laravel 与 Node.js 打造的 Web、移动端及全栈项目精选。',
      eyebrow: '精选作品',
      titleLine1: '从原型构想到',
      titleLine2: '稳定上线的数字产品。',
      intro: '涵盖 Web 应用、Flutter 移动应用以及 Laravel / Node.js 后端系统。点击任意项目可查看完整案例详情。',
      displayedLabel: '当前展示项目',
      periodLabel: '时间跨度',
      all: '全部',
      categories: { 'Full-Stack': '全栈', 'Web': 'Web', 'Mobile': '移动端' },
      statuses: { 'En production': '已上线', 'Livré': '已交付', 'En cours': '进行中' },
      viewShowcase: '展示视图',
      viewIndex: '列表视图',
      featuredTag: '精选项目',
      openCaseStudy: '查看案例详情',
      viewDetail: '查看详情',
      tableProject: '项目与客户',
      tableCategory: '分类',
      tableStack: '技术栈',
      tableYear: '年份',
      backToProjects: '返回项目列表',
      liveDemo: '在线预览',
      sourceCode: '源代码',
      metaClient: '客户',
      metaRole: '角色',
      metaDuration: '周期',
      metaId: '唯一标识',
      techStackLabel: '技术栈',
      overviewEyebrow: '项目概述',
      challengeEyebrow: '面临挑战',
      solutionEyebrow: '解决方案',
      highlightsEyebrow: '核心亮点与成果',
      prevProject: '上一个项目',
      nextProject: '下一个项目',
      notFoundEyebrow: '未找到项目',
      notFoundTitle: '没有与该标识符匹配的项目。',
      notFoundText: '请求的 UUID 不存在或已被移除，您可以返回项目列表浏览全部作品。',
      notFoundBack: '查看全部项目'
    },
    aboutPage: {
      seoTitle: '关于',
      eyebrow: '关于我',
      headline: ['全栈开发工程师，', '兼顾工程严谨与界面细节。'],
      lead: '我是 AFANTSAO Komi Ebénezer Aménouvévé，常驻多哥洛美，专注于打造易用且经得起时间考验的 Web 与移动应用。',
      ctaContact: '讨论项目合作',
      ctaCv: '下载简历',
      whoEyebrow: '个人简介',
      paragraphs: [
        '我的开发实践覆盖完整技术链：从 Vue、Nuxt、React 前端界面与 Flutter 跨平台移动应用，到基于 Laravel、Node.js、MySQL 和 PostgreSQL 的稳定后端服务。',
        '在写下第一行代码之前，我始终先深入理解真实业务需求。一款优秀的产品不仅界面得体，更需要加载迅速、易于维护并切实解决用户痛点。',
        '目前我与多哥本地及国际客户、产品团队和创业者合作，承接专项开发或端到端完整项目交付。'
      ],
      factsTitle: '基本信息',
      facts: [
        { label: '全名', value: 'AFANTSAO Komi Ebénezer Aménouvévé' },
        { label: '所在地', value: '多哥 洛美 (UTC+0)' },
        { label: '专注领域', value: 'Web、Flutter 移动端与后端' },
        { label: '工作语言', value: '法语、英语' },
        { label: '合作方式', value: '远程与本地协作' }
      ],
      skillsEyebrow: '技术能力',
      skillsTitle: '我的技术生态。',
      skillsSubtitle: '日常用于交付 Web、移动端与后端系统的核心技术与工具。',
      skillGroups: [
        { number: '01', title: 'Web 前端', subtitle: '现代、快速且无障碍的用户界面' },
        { number: '02', title: '移动应用开发', subtitle: '流畅的 Android 与 iOS 跨平台体验' },
        { number: '03', title: '后端与数据库', subtitle: '安全可靠的 API 与数据建模' },
        { number: '04', title: '工具与协作流程', subtitle: '版本控制、容器化与稳定发布' }
      ],
      timelineEyebrow: '履历',
      timelineTitle: '工作经历与教育背景。',
      timeline: [
        {
          period: '2024 - 至今',
          type: '经历',
          title: '独立全栈 Web 与移动开发工程师',
          organization: '自由职业',
          location: '多哥洛美 · 远程',
          description: '为中小企业与创业者设计并交付 Web 应用（Vue、Nuxt、React）、Flutter 移动应用及 Laravel / Node.js API。',
          tags: ['Nuxt', 'React.js', 'Flutter', 'Laravel', 'PostgreSQL']
        },
        {
          period: '2023 - 2024',
          type: '经历',
          title: 'Web 与后端开发工程师',
          organization: '技术项目与团队协作',
          location: '多哥洛美',
          description: '开发内部管理平台与响应式界面，设计 MySQL / PostgreSQL 数据库结构并落地 GitHub 协作流程。',
          tags: ['Vue.js', 'Laravel', 'Node.js', 'MySQL', 'GitHub']
        },
        {
          period: '2021 - 2023',
          type: '教育',
          title: '软件工程与 Web/移动开发学习',
          organization: '高校课程与实战项目',
          location: '多哥洛美',
          description: '系统学习算法、软件架构、关系型数据库及现代 Web 与移动应用开发技术。',
          tags: ['算法', 'SQL', 'Web', '移动端']
        }
      ],
      methodEyebrow: '工作方式',
      methodTitle: '我的开发原则。',
      principles: [
        {
          number: '01',
          title: '清晰可维护的代码',
          description: '结构清晰、类型完整、文档明确，确保项目在上线数月后依然能够轻松迭代。'
        },
        {
          number: '02',
          title: '从一开始关注性能',
          description: '优化查询与资源加载，确保在桌面端与移动网络环境下都能保持流畅体验。'
        },
        {
          number: '03',
          title: '透明高效的沟通',
          description: '定期同步进度，在每个关键节点提供可交互演示，并给出务实的技术建议。'
        }
      ]
    },
    blogPage: {
      seoTitle: '博客',
      seoDesc: '关于 Vue、Nuxt、React、Flutter、Laravel、Node.js 与数据库的技术文章和实践笔记。',
      eyebrow: '博客与技术笔记',
      titleLine1: '分享实战中积累的',
      titleLine2: '开发经验与思考。',
      intro: '涵盖 Web 与移动架构、Laravel 与 Node.js API、数据库选型与前端实践，力求简明实用。',
      all: '全部',
      categories: { 'Full-Stack': '全栈', 'Mobile': '移动端', 'Base de données': '数据库', 'Front-end': '前端' },
      searchPlaceholder: '搜索主题或技术关键词...',
      emptyTitle: '没有找到匹配的文章。',
      resetFilters: '重置筛选',
      readArticle: '阅读全文',
      backToBlog: '返回博客',
      readSuffix: '阅读',
      tocTitle: '目录',
      authorTitle: '作者',
      prevPost: '上一篇文章',
      nextPost: '下一篇文章',
      notFoundEyebrow: '未找到文章',
      notFoundTitle: '没有与该标识符匹配的文章。',
      notFoundText: '请求的 UUID 不存在或文章已被移动。'
    },
    contactPage: {
      seoTitle: '联系',
      eyebrow: '联系方式',
      titleLine1: '一起聊聊您的',
      titleLine2: '下一个项目。',
      intro: '需要 Web 应用、Flutter 移动应用或可靠的后端架构？欢迎发消息告诉我您的核心需求，我通常会在 24 小时内回复。',
      directEmail: '直接邮件',
      copyAddress: '复制邮箱',
      copiedAddress: '已复制邮箱',
      locationTitle: '所在地与当地时间',
      currentTime: '当前时间',
      socialsTitle: '社交平台',
      needType: '项目类型',
      projectTypes: ['Web 应用', 'Flutter 移动应用', 'API / 后端', '改版 / 性能审计', '其他'],
      fullName: '您的姓名',
      namePlaceholder: '请输入姓名',
      emailLabel: '电子邮箱',
      emailPlaceholder: 'you@example.com',
      messageLabel: '项目说明',
      messagePlaceholder: '请简要介绍您的项目需求、预期时间或任何问题...',
      responseHint: '通常在 24 小时工作日内回复。',
      submit: '发送消息',
      submitting: '正在发送...',
      errorName: '请填写您的姓名。',
      errorEmail: '请输入有效的电子邮箱地址。',
      errorMessage: '请简要描述您的项目（至少 15 个字符）。',
      successTitle: '消息已准备好，感谢您',
      successTextBefore: '您关于',
      successTextMiddle: '的咨询已在界面记录。我会尽快回复至邮箱',
      sendAnother: '发送另一条消息',
      openMailClient: '在邮件客户端打开'
    }
  }
}
