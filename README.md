# Portfolio Frontend (Site Public Nuxt 4)

Site portfolio public développé avec Nuxt 4 et Nuxt UI, connecté à l'API Laravel (`portfolio-backend`) et entièrement administrable depuis `portfolio-dashboard`.

## Stack technique

- **Nuxt** `^4.7.1` & **Vue** `^3.5`
- **Nuxt UI** `^4.13` & **Tailwind CSS** `^4.3`
- **Pinia** (`@pinia/nuxt`) pour les stores de données
- **Axios** (`axios`) configuré via `app/plugins/axios.ts`
- **ESLint** (`@nuxt/eslint` + `eslint-plugin-better-tailwindcss`) & **TypeScript**

## Fonctionnalités principales

- **Multilingue (FR / EN / ZH)** :
  - Interface traduite via `app/data/i18n.ts` et `useI18n.ts` (état partagé réactif).
  - Traduction automatique du contenu dynamique issu de la base de données (projets, articles de blog, expériences) via `useAutoTranslate.ts` et `/api/translate`, avec cache mémoire et affichage du loader global pendant la traduction.
- **Page d'accueil (`/`)** :
  - Hero avec badge interactif 3D (photo synchronisée depuis le dashboard), bouton CV dynamique (PDF/Word), localisation, heure locale en direct et liens sociaux.
  - Ruban animé des technologies (`HomeStackMarquee.vue`).
  - Présentation, services en grille éditoriale, projets sélectionnés (avec boutons directs vers le site en ligne et/ou GitHub), derniers articles de blog et appel à l'action.
- **Projets (`/projets` & `/projets/[id]`)** :
  - Vitrine paginée avec recherche, filtres par catégorie et état vide illustré.
  - Étude de cas complète : slider médias (couverture + galerie) avec lightbox plein écran navigable au clavier, sections conditionnelles (présentation, défi, solution, résultats), fonctionnalités implémentées avec captures, stack technique avec logos, et navigation Précédent/Suivant avec transition 3D.
- **À propos (`/a-propos`)** :
  - Schéma animé séquentiel du cycle de conception (`UI/UX -> FRONT -> API & AUTH -> DATABASE -> AI/LLM -> DEPLOY`).
  - Compétences groupées dynamiquement depuis la table `technologies`.
  - Parcours expériences & formations dynamique depuis la table `experiences`.
- **Blog (`/blog` & `/blog/[id]`)** :
  - Liste paginée avec recherche et filtre par catégorie.
  - Lecture d'article avec rendu HTML riche (Quill), sommaire automatique, documents téléchargeables, vidéos intégrées, galerie et navigation Précédent/Suivant.
- **Contact (`/contact`)** :
  - Formulaire connecté à `POST /api/messages` (type de besoin, nom, email, téléphone optionnel, message) avec validation et gestion d'erreurs.
  - Coordonnées directes, copie d'email en un clic, heure locale à Lomé et réseaux sociaux chargés dynamiquement.

## Configuration & Démarrage

### Prérequis

- Node.js 20+
- `pnpm` (`pnpm@12`)
- Backend Laravel démarré (`http://127.0.0.1:8000`)

### Variables d'environnement (`.env`)

```env
VITE_API_DEV_URL=http://127.0.0.1:8000/api
VITE_APP_PROD_URL=https://votre-api-production.com/api
VITE_STORAGE_URL=http://127.0.0.1:8000/storage
```

### Installation et lancement

```bash
pnpm install
pnpm dev
```

Le site public est accessible sur `http://localhost:3000`.

### Qualité, Typage & Build

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm preview
```

## Structure du projet

```text
app/
├── assets/css/main.css        # Palette éditoriale, typographie et animations globales
├── components/                # Composants réutilisables (Hero, Badge, Services, Projects, Blog, Loader, ...)
├── composables/               # useI18n, useAutoTranslate, useGlobalLoader, useScrollReveal
├── data/                      # i18n.ts (FR/EN/ZH) et profile.ts
├── layouts/default.vue        # Header, navigation responsive, sélecteur de langue et footer
├── pages/                     # index.vue, projets/, a-propos.vue, blog/, contact.vue
├── plugins/axios.ts           # Configuration globale d'Axios
└── stores/                    # profile.ts, siteInfo.ts, projects.ts, technologies.ts, experiences.ts, blogs.ts
```
