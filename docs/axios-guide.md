# Guide débutant : configurer et utiliser Axios dans Nuxt 4 avec `.env`

Cette fiche explique pas à pas le fonctionnement de `app/plugins/axios.ts` dans ce projet, pour que tu puisses comprendre chaque ligne et le reproduire facilement dans tes futurs projets.

---

## 1. Vue d'ensemble : comment tout est relié

Le fonctionnement repose sur **2 fichiers** seulement (pas besoin de toucher `nuxt.config.ts`) :

1. **`.env`** : contient tes URLs selon l'environnement (local ou production).
2. **`app/plugins/axios.ts`** : lu automatiquement par Nuxt au démarrage, il configure Axios avec les valeurs du `.env` puis le rend disponible partout via `$axios` et `$storageUrl`.

### Pourquoi les variables commencent par `VITE_` ?

Nuxt utilise **Vite** en interne. Par sécurité, Vite bloque côté navigateur toutes les variables du `.env` qui ne commencent pas par `VITE_` (pour éviter d'exposer accidentellement un mot de passe serveur).

Dans `.env` :

```env
VITE_IS_LOCAL=true
VITE_API_DEV_URL="http://127.0.0.1:8000/api"
VITE_APP_PROD_URL=""
VITE_STORAGE_URL="http://127.0.0.1:8000/storage"
```

Toutes ces variables deviennent automatiquement accessibles dans le code via `import.meta.env.VITE_...`.

---

## 2. Le code complet de `app/plugins/axios.ts`

```ts
import axios from 'axios'

let interceptorsRegistered = false

export default defineNuxtPlugin(() => {
  const isLocal = import.meta.env.VITE_IS_LOCAL === 'true'
  const baseURL = isLocal
    ? import.meta.env.VITE_API_DEV_URL || ''
    : import.meta.env.VITE_APP_PROD_URL || ''
  const storageUrl = import.meta.env.VITE_STORAGE_URL || ''

  axios.defaults.baseURL = baseURL
  axios.defaults.timeout = 15_000
  axios.defaults.headers.common.Accept = 'application/json'

  if (!interceptorsRegistered) {
    interceptorsRegistered = true

    axios.interceptors.request.use((request) => {
      const locale = useCookie<string>('portfolio_locale')
      if (locale.value) {
        request.headers['Accept-Language'] = locale.value
      }
      return request
    })

    axios.interceptors.response.use(
      response => response,
      (error) => {
        if (import.meta.dev) {
          console.error('[Axios]', error.response?.status ?? 'NETWORK', error.config?.url, error.message)
        }
        return Promise.reject(error)
      }
    )
  }

  return {
    provide: {
      axios,
      storageUrl
    }
  }
})
```

---

## 3. Explication ligne par ligne

### A. Import et garde anti-doublon

```ts
import axios from 'axios'

let interceptorsRegistered = false
```

- `import axios from 'axios'` : importe la librairie Axios qui permet d'envoyer des requêtes HTTP (`GET`, `POST`, `PUT`, `DELETE`).
- `let interceptorsRegistered = false` : sert de garde. Comme on configure l'objet global `axios`, cette variable garantit que nos intercepteurs ne seront enregistrés **qu'une seule fois**, même si le plugin est ré-exécuté.

### B. Déclaration du plugin Nuxt

```ts
export default defineNuxtPlugin(() => {
```

Tout fichier placé dans `app/plugins/` qui exporte `defineNuxtPlugin(...)` est exécuté automatiquement au lancement de l'application Nuxt.

### C. Lecture du `.env` et choix automatique de l'URL

```ts
  const isLocal = import.meta.env.VITE_IS_LOCAL === 'true'
  const baseURL = isLocal
    ? import.meta.env.VITE_API_DEV_URL || ''
    : import.meta.env.VITE_APP_PROD_URL || ''
  const storageUrl = import.meta.env.VITE_STORAGE_URL || ''
```

- Dans un `.env`, **tout est toujours du texte** (`'true'`, pas le booléen `true`). On compare donc avec `=== 'true'` pour obtenir un vrai booléen `isLocal`.
- L'opérateur ternaire (`condition ? valeurSiVrai : valeurSiFaux`) choisit :
  - `VITE_API_DEV_URL` si `VITE_IS_LOCAL=true` ;
  - `VITE_APP_PROD_URL` sinon.
- `|| ''` évite d'avoir `undefined` si une variable est vide.
- `storageUrl` stocke l'URL de base de tes fichiers/images (ex. `http://127.0.0.1:8000/storage`).

### D. Paramètres par défaut d'Axios

```ts
  axios.defaults.baseURL = baseURL
  axios.defaults.timeout = 15_000
  axios.defaults.headers.common.Accept = 'application/json'
```

- `baseURL` : préfixe collé automatiquement devant chaque route. Un appel à `$axios.get('/projects')` appelle réellement `http://127.0.0.1:8000/api/projects`.
- `timeout = 15_000` : délai maximum d'attente en millisecondes (`15 000 ms` = 15 secondes). Au-delà, la requête est annulée proprement.
- `headers.common.Accept = 'application/json'` : indique au backend (Laravel, Node.js, etc.) que le front-end attend toujours des réponses au format JSON.
- On ne force pas `Content-Type` afin qu'Axios choisisse tout seul `application/json` pour un objet classique et `multipart/form-data` pour un envoi de fichier (`FormData`).

### E. L'intercepteur de requête (`request`)

```ts
    axios.interceptors.request.use((request) => {
      const locale = useCookie<string>('portfolio_locale')
      if (locale.value) {
        request.headers['Accept-Language'] = locale.value
      }
      return request
    })
```

Un intercepteur de requête s'exécute **automatiquement avant chaque appel API** :
- Il lit la langue choisie par le visiteur (`fr`, `en` ou `zh`) dans le cookie `portfolio_locale`.
- Il ajoute l'en-tête HTTP `Accept-Language` à la requête pour que ton backend puisse renvoyer le contenu dans la bonne langue.
- **`return request` est obligatoire** : sans lui, la requête ne part jamais.

### F. L'intercepteur de réponse (`response`)

```ts
    axios.interceptors.response.use(
      response => response,
      (error) => {
        if (import.meta.dev) {
          console.error('[Axios]', error.response?.status ?? 'NETWORK', error.config?.url, error.message)
        }
        return Promise.reject(error)
      }
    )
```

Il prend deux fonctions :
1. **En cas de succès** (`response => response`) : on laisse passer la réponse telle quelle.
2. **En cas d'erreur** (`(error) => ...`) :
   - Si on est en développement (`import.meta.dev`), on affiche dans la console le code HTTP (ex. `404`, `422`, `500`, ou `NETWORK` si le serveur est éteint), l'URL appelée et le message.
   - `return Promise.reject(error)` est indispensable pour que le `catch (error)` de ta page ou de ton composant reçoive bien l'erreur.

### G. Exposition globale via `provide`

```ts
  return {
    provide: {
      axios,
      storageUrl
    }
  }
```

Nuxt préfixe automatiquement par `$` tout ce qui est dans `provide`. Tu obtiens donc `$axios` et `$storageUrl` partout dans l'application avec `useNuxtApp()`.

---

## 4. Comment utiliser `$axios` et `$storageUrl` dans tes pages

### Exemple 1 : Récupérer une liste (`GET`)

```ts
<script setup lang="ts">
const { $axios } = useNuxtApp()

const projects = ref([])
const loading = ref(true)

onMounted(async () => {
  try {
    const response = await $axios.get('/projects')
    projects.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des projets', error)
  } finally {
    loading.value = false
  }
})
</script>
```

### Exemple 2 : Envoyer un formulaire (`POST`)

```ts
const { $axios } = useNuxtApp()

async function sendContact() {
  try {
    await $axios.post('/contact', {
      name: form.name,
      email: form.email,
      message: form.message
    })
    submitted.value = true
  } catch (error) {
    console.error('Erreur lors de l\'envoi', error)
  }
}
```

### Exemple 3 : Construire l'URL d'une image depuis le backend

```ts
const { $storageUrl } = useNuxtApp()

const coverUrl = `${$storageUrl}/projects/mon-image.jpg`
// Résultat : http://127.0.0.1:8000/storage/projects/mon-image.jpg
```

---

## 5. Erreurs courantes à éviter

1. **Oublier le préfixe `VITE_`** dans `.env` : sans `VITE_`, `import.meta.env.MA_VAR` vaudra `undefined` dans le navigateur.
2. **Ne pas redémarrer `pnpm dev`** après avoir modifié `.env` : Vite lit le fichier `.env` au démarrage du serveur.
3. **Oublier `return request`** dans `axios.interceptors.request.use(...)` : toutes les requêtes resteront bloquées.
4. **Erreur CORS avec Laravel sur `http://127.0.0.1:8000`** : pense à autoriser `http://localhost:3000` dans `config/cors.php` côté Laravel (`'allowed_origins' => ['http://localhost:3000']`).

---

## 6. Check-list pour le refaire de zéro sur un autre projet

1. Installer Axios : `pnpm add axios`
2. Créer `.env.example` et `.env` avec des variables préfixées `VITE_...`
3. Créer `app/plugins/axios.ts` avec `defineNuxtPlugin`
4. Lire `import.meta.env.VITE_...`, configurer `axios.defaults` et retourner `provide: { axios }`
5. Utiliser `const { $axios } = useNuxtApp()` dans tes pages, composants ou stores Pinia.
