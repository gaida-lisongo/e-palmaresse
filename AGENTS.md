## Règles de travail (projet Next.js admin dashboard)

### Template / Layout (obligatoire)

- Toujours réutiliser le layout et la structure de la template existante (App Router).
- Toujours réutiliser les composants déjà présents dans `src/components/**` (Layouts, Tables, FormElements, ui, etc.).
- Ne jamais créer de nouveaux composants dans `src/components/` (ni nouveaux “design systems”).
  - Si un besoin UI n’existe pas tel quel : modifier/étendre un composant existant ou composer plusieurs composants existants.
  - Les “pages” / “route segments” dans `src/app/**` peuvent contenir du JSX, mais la logique UI doit rester basée sur les composants existants.

### Dépendances (obligatoire)

- Ne pas ajouter de librairies additionnelles (pas de SWR, TanStack Query, axios, zod, etc.).
- Utiliser `fetch` natif et des utilitaires internes.

### Requêtes HTTP (obligatoire)

- Utiliser l’utilitaire unique `src/utils/request.ts` pour effectuer des requêtes HTTP.
  - Objectif : standardiser la gestion des erreurs, les retours typés et (si nécessaire) un cache TTL best-effort.
  - Privilégier un proxy côté serveur via `src/app/api/**/route.ts` pour éviter les appels directs depuis le client.

### Variables d’environnement

- Définir l’URL de l’API externe via une variable d’environnement (ex : `API_BASE_URL` côté serveur, et/ou `NEXT_PUBLIC_API_BASE_URL` si nécessaire).
- Ne jamais hardcoder une URL de prod dans le code.
