// Articles du blog (chacun possède un UUID unique pour /blog/[id]).
// Ajoute ou modifie tes articles directement ici.

export type BlogCategory = 'Full-Stack' | 'Mobile' | 'Base de données' | 'Front-end'

export interface BlogSection {
  id: string
  heading: string
  paragraphs: string[]
  code?: {
    language: string
    snippet: string
  }
}

export interface BlogPost {
  id: string
  title: string
  category: BlogCategory
  date: string
  readTime: string
  featured?: boolean
  accent: 'primary' | 'secondary'
  excerpt: string
  tags: string[]
  sections: BlogSection[]
}

export const blogPosts: BlogPost[] = [
  {
    id: 'c4e91f20-7a3b-4d5e-8f12-91a6b4c3d801',
    title: 'Connecter proprement une API Laravel avec Nuxt ou React',
    category: 'Full-Stack',
    date: '18 Déc 2026',
    readTime: '5 min',
    featured: true,
    accent: 'secondary',
    excerpt: 'Authentification, gestion des erreurs et typage des réponses pour un duo front-end / back-end agréable à maintenir.',
    tags: ['Laravel', 'Nuxt', 'React.js', 'API REST'],
    sections: [
      {
        id: 'contrat-api',
        heading: '1. Définir un contrat de réponse cohérent',
        paragraphs: [
          'Quand le front-end (Nuxt ou React) et le back-end (Laravel) évoluent ensemble, la première source de bugs vient souvent de réponses JSON incohérentes. Utiliser des API Resources côté Laravel permet de garantir une forme stable pour chaque ressource.',
          'En parallèle, centraliser les types TypeScript côté front-end évite les champs inattendus et rend l\'autocomplétion fiable dans toute l\'application.'
        ],
        code: {
          language: 'php',
          snippet: `// app/Http/Resources/ProjectResource.php
public function toArray(Request $request): array
{
    return [
        'id' => $this->uuid,
        'title' => $this->title,
        'status' => $this->status,
        'updated_at' => $this->updated_at->toIso8601String(),
    ];
}`
        }
      },
      {
        id: 'erreurs-validation',
        heading: '2. Harmoniser la gestion des erreurs et de la validation',
        paragraphs: [
          'Laravel renvoie naturellement un statut HTTP 422 avec un objet errors détaillant chaque champ invalide. Côté Nuxt, un petit wrapper autour de $fetch suffit pour intercepter les 401/422 et mapper proprement les erreurs sous chaque champ de formulaire.',
          'Cette discipline fait gagner énormément de temps dès que l\'application dépasse quelques écrans.'
        ]
      },
      {
        id: 'securite-cors',
        heading: '3. Soigner CORS et l\'authentification dès le premier jour',
        paragraphs: [
          'Avec Sanctum (cookies SPA) ou des tokens Bearer pour une app mobile Flutter en parallèle, configurez des règles CORS strictes par environnement et évitez de stocker des secrets côté client.'
        ]
      }
    ]
  },
  {
    id: '9a2d5b74-3c8e-4f1a-b604-27e8d9f1c502',
    title: 'Structurer une application Flutter prête à évoluer',
    category: 'Mobile',
    date: '29 Nov 2026',
    readTime: '4 min',
    accent: 'primary',
    excerpt: 'Organisation par fonctionnalités, gestion d\'état claire et bonnes pratiques pour garder un projet mobile fluide.',
    tags: ['Flutter', 'Dart', 'Architecture'],
    sections: [
      {
        id: 'feature-first',
        heading: '1. Privilégier une organisation par fonctionnalité',
        paragraphs: [
          'Plutôt que de regrouper tous les écrans dans un dossier screens/ et tous les modèles dans models/, organiser le code par fonctionnalité (auth, orders, profile) rend chaque module autonome et rapide à retrouver.',
          'Chaque dossier embarque ses écrans, son contrôleur d\'état et son dépôt de données.'
        ],
        code: {
          language: 'text',
          snippet: `lib/
├── core/          # thème, client HTTP, routeur
└── features/
    ├── auth/      # data, presentation, state
    ├── orders/
    └── profile/`
        }
      },
      {
        id: 'performance-mobile',
        heading: '2. Penser aux réseaux instables et aux téléphones modestes',
        paragraphs: [
          'En Afrique de l\'Ouest comme partout ailleurs, beaucoup d\'utilisateurs naviguent sur des connexions mobiles variables. Mettre en cache les dernières données consultées et afficher des états de chargement clairs transforme la perception de rapidité.'
        ]
      }
    ]
  },
  {
    id: '6f1b8e39-2d4a-4c7b-9e51-83c2a4d6f703',
    title: 'MySQL ou PostgreSQL : comment choisir selon son projet',
    category: 'Base de données',
    date: '14 Oct 2026',
    readTime: '6 min',
    accent: 'secondary',
    excerpt: 'Comparaison pragmatique des points forts de chaque SGBD sur des cas concrets en production.',
    tags: ['MySQL', 'PostgreSQL', 'Backend'],
    sections: [
      {
        id: 'points-communs',
        heading: '1. Deux choix solides et éprouvés',
        paragraphs: [
          'MySQL et PostgreSQL couvrent largement 95 % des besoins web et mobiles courants. La question n\'est pas de savoir lequel est "meilleur" dans l\'absolu, mais lequel colle le mieux aux contraintes de votre projet et de votre hébergement.'
        ]
      },
      {
        id: 'quand-postgresql',
        heading: '2. Quand privilégier PostgreSQL',
        paragraphs: [
          'PostgreSQL brille dès que vous avez besoin de requêtes analytiques avancées, de types riches (JSONB indexable, UUID natif, tableaux), de contraintes strictes ou de recherche plein texte poussée.'
        ]
      },
      {
        id: 'quand-mysql',
        heading: '3. Quand MySQL reste idéal',
        paragraphs: [
          'MySQL reste redoutablement efficace pour des applications orientées lecture rapide, des hébergements mutualisés ou des équipes déjà rodées à son écosystème. Dans les deux cas, de bons index et des migrations propres font toute la différence.'
        ]
      }
    ]
  },
  {
    id: '2e7c4a18-5f9d-4b3c-a816-54b9e1c7a904',
    title: 'Des animations web fluides sans alourdir la page',
    category: 'Front-end',
    date: '22 Sep 2026',
    readTime: '4 min',
    accent: 'primary',
    excerpt: 'Pourquoi privilégier transform, opacity et clip-path, et comment respecter les préférences de mouvement des utilisateurs.',
    tags: ['CSS', 'Performance', 'Accessibilité'],
    sections: [
      {
        id: 'compositor',
        heading: '1. Rester sur le thread compositor',
        paragraphs: [
          'Animer width, height ou top oblige le navigateur à recalculer la mise en page à chaque image. En animant transform, opacity et clip-path, le GPU prend le relais et l\'interface reste fluide à 60 fps même sur mobile.'
        ]
      },
      {
        id: 'reduced-motion',
        heading: '2. Respecter prefers-reduced-motion',
        paragraphs: [
          'Certaines personnes activent la réduction des animations dans leur système. Encadrer les mouvements non essentiels dans @media (prefers-reduced-motion: no-preference) garantit une expérience confortable pour tous sans sacrifier la lisibilité.'
        ]
      }
    ]
  }
]

export function getPostById(id: string) {
  return blogPosts.find(post => post.id === id)
}
