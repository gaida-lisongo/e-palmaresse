Vous êtes un expert en développement full-stack avec Next.js et Node.js. Je vous fournis le README d'une API existante (Node.js + Express + MongoDB) pour gérer des données éducatives (provinces, établissements, systèmes, cycles, filières, programmes et années académiques). L'API est déjà déployée et accessible via Docker.

Votre mission : Générer du code pour une application cliente Next.js qui utilise cette API. Spécifiquement, créez des **actions serveur** (API routes dans Next.js) pour interagir avec l'API externe, et des exemples d'utilisation côté client (composants/pages React). Les actions serveur doivent servir de proxy sécurisé pour éviter les appels directs depuis le client (CORS, sécurité, etc.).

**Contexte de l'API (README complet) :**

# Server Palmaresse (API)

API Node.js (Express) + MongoDB pour gérer : provinces, établissements, systèmes, cycles, filières, programmes et années académiques.

## Démarrage rapide (Docker)

Prérequis : Docker + Docker Compose.

```bash
docker compose up -d --build
docker compose ps
docker compose logs -f api
```

Base URL (par défaut) : `http://localhost:5000`

## Variables d’environnement

Fichier `.env` (exemple minimal) :

```env
PORT=5000
MONGO_URI=mongodb://root:password@db:27017/palmares_db?authSource=admin
JWT_SECRET=change_me
NODE_ENV=production
```

## Convention de réponses (contrat JSON)

La plupart des endpoints renvoient :

### Succès

```json
{
  "message": "…",
  "data": {},
  "success": true
}
```

ou pour des listes :

```json
{
  "message": "…",
  "data": [],
  "total": 0,
  "success": true
}
```

### Erreur

```json
{ "error": "…" }
```

## Identifiants

Les `_id` stockés en base sont des **UUID (string)** (pas des `ObjectId` MongoDB).

Exemple : `"8f3c2ad7-3ce6-4b1e-8f4b-52e42bce7b22"`

## Préfixe API

Toutes les routes métier sont sous : `/api/v1`

Santé :

- `GET /` → texte `"API Ministère de l'Éducation - Opérationnelle"`

---

# Endpoints (avec exemples)

Dans les exemples ci-dessous, remplace les IDs par ceux retournés dans `data._id`.

## Provinces

### Créer une province

- `POST /api/v1/province`

Body :
```json
{ "designation": "Nouakchott" }
```

Réponse attendue (201) :
```json
{ "message": "Province créée avec succès", "data": { "_id": "…", "designation": "Nouakchott", "slug": "nouakchott" }, "success": true }
```

### Lister les provinces

- `GET /api/v1/provinces?search=&offset=0&limit=100`

Réponse attendue (200) :
```json
{ "message": "Provinces récupérées avec succès", "data": [], "total": 0, "success": true }
```

### Mettre à jour une province

- `PUT /api/v1/province/:provinceId`

Body (exemple) :
```json
{ "designation": "Nouakchott Ouest" }
```

### Supprimer une province

- `DELETE /api/v1/province/:provinceId`

Note : supprime aussi les établissements liés.

---

## Établissements

### Créer un établissement

- `POST /api/v1/etablissement`

Body :
```json
{ "provinceId": "…", "designation": "Université X", "nni": "NNI-0001" }
```

Réponse attendue (201) :
```json
{ "message": "Établissement créé avec succès", "data": { "_id": "…", "designation": "Université X", "slug": "universite-x", "nni": "NNI-0001", "province": "…", "isVerified": false }, "success": true }
```

### Lister les établissements (vérifiés uniquement)

- `GET /api/v1/etablissements?search=&offset=0&limit=100`

Note importante : l’API ne renvoie que les établissements avec `isVerified=true`.

### Lister par province

- `GET /api/v1/etablissements/province/:provinceId?search=&offset=0&limit=100`

### Mettre à jour / Vérifier un établissement

- `PUT /api/v1/etablissement/:etablissementId`

Body (exemple) :
```json
{ "isVerified": true }
```

### Supprimer un établissement

- `DELETE /api/v1/etablissement/:etablissementId` → “soft delete” (met `isVerified=false`)
- `DELETE /api/v1/etablissement/:etablissementId/hard` → suppression définitive

---

## Systèmes (ex: LMD)

### Créer un système

- `POST /api/v1/systemes`

Body :
```json
{ "designation": "LMD", "slug": "lmd" }
```

### Lister les systèmes

- `GET /api/v1/systemes?slug=&designation=&status=&offset=0&limit=100`

### Mettre à jour un système

- `PUT /api/v1/systemes/:id`

Body (exemple) :
```json
{ "designation": "LMD (MAJ)" }
```

### Supprimer un système

- `DELETE /api/v1/systemes/:id`

Note : supprime en cascade les cycles du système.

---

## Cycles

### Créer un cycle

- `POST /api/v1/cycles`

Body :
```json
{ "designation": "Licence", "credits": 180, "systeme": "…", "isActivate": true }
```

### Lister les cycles (activés uniquement)

- `GET /api/v1/cycles?slug=&designation=&systemeId=&isActivate=true&offset=0&limit=100`

Note importante : l’API ne renvoie que les cycles avec `isActivate=true`.

### Activer / Mettre à jour un cycle

- `PUT /api/v1/cycles/:id`

Body (exemple) :
```json
{ "isActivate": true }
```

### Supprimer un cycle

- `DELETE /api/v1/cycles/:id`

Note : supprime en cascade les filières du cycle.

---

## Filières

### Créer une filière

- `POST /api/v1/filieres`

Body :
```json
{ "designation": "Informatique", "cycle": "…", "isActivate": true }
```

### Lister les filières (activées uniquement)

- `GET /api/v1/filieres?slug=&designation=&cycleId=&offset=0&limit=100`

### Activer / Mettre à jour une filière

- `PUT /api/v1/filieres/:id`

Body (exemple) :
```json
{ "isActivate": true }
```

### Supprimer une filière

- `DELETE /api/v1/filieres/:id`

Note : supprime en cascade les programmes de la filière.

---

## Associations établissement ⇄ filières

### Associer des filières à un établissement

- `POST /api/v1/filieres/etablissement/:etab_id`

Body :
```json
{
  "filieres": ["…", "…"],
  "faculte": "Faculté des Sciences",
  "email": "contact@univx.edu",
  "telephone": "+22200000000",
  "chef_faculte": "Nom Prénom",
  "isActivate": true
}
```

### Lister les associations (activées uniquement)

- `GET /api/v1/filieres/etablissements?etabDesignation=&filiereDesignation=&offset=0&limit=100`

### Mettre à jour une association (par établissement)

- `PUT /api/v1/filieres/etablissement/:etab_id`

Body (exemple) :
```json
{ "isActivate": true }
```

### Supprimer une association (par établissement)

- `DELETE /api/v1/filieres/etablissement/:etab_id`

---

## Programmes

### Créer un programme

- `POST /api/v1/programmes`

Body :
```json
{ "credits": 30, "slug": "l1-info-s1", "niveau": "L1", "filiere": "…" }
```

### Lister les programmes

- `GET /api/v1/programmes?slug=&niveau=&filiereId=&offset=0&limit=100`

### Mettre à jour un programme

- `PUT /api/v1/programmes/:id`

Body (exemple) :
```json
{ "credits": 35 }
```

### Supprimer un programme

- `DELETE /api/v1/programmes/:id`

---

## Années académiques

### Créer une année académique

- `POST /api/v1/annees`

Body (ISO 8601 recommandé) :
```json
{ "date_debut": "2025-09-01T00:00:00.000Z", "date_fin": "2026-06-30T00:00:00.000Z" }
```

Réponse attendue (201) :
```json
{ "message": "Année académique créée avec succès", "data": { "_id": "…", "slug": "2025-2026", "date_debut": "…", "date_fin": "…" }, "success": true }
```

### Lister les années académiques

- `GET /api/v1/annees?search=2025-2026&offset=0&limit=100`

### Mettre à jour une année académique

- `PUT /api/v1/annees/:id`

Body (exemple) :
```json
{ "date_fin": "2026-07-15T00:00:00.000Z" }
```

### Supprimer une année académique

- `DELETE /api/v1/annees/:id`

---

# Scénario de seed (ordre conseillé)

1. Créer une `province`
2. Créer un `etablissement` dans la province, puis le passer `isVerified=true`
3. Créer un `systeme`
4. Créer un `cycle` lié au système, puis le passer `isActivate=true`
5. Créer une `filiere` liée au cycle, puis la passer `isActivate=true`
6. Créer un `programme` lié à la filière
7. Associer des `filieres` à l’établissement, puis passer l’association `isActivate=true`

# Debug

- Logs API : `docker compose logs -f api`
- Logs DB : `docker compose logs -f db`



**Objectifs spécifiques :**
1. **Actions serveur (API Routes Next.js)** : Créez des routes API dans `/pages/api/` ou `/app/api/` (selon la version de Next.js, préférez App Router si moderne). Chaque route doit :
   - Appeler l'API externe (base URL : `http://localhost:5000` ou configurable via env).
   - Gérer les erreurs (ex. : retourner des erreurs JSON cohérentes avec le contrat de l'API).
   - Inclure une authentification basique si nécessaire (ex. : JWT via headers, mais simplifiez pour l'exemple).
   - Respecter les conventions de l'API (UUID pour IDs, réponses JSON avec `success`, `data`, etc.).
   - Couvrir au moins les endpoints principaux : provinces, établissements, systèmes, cycles, filières, programmes, années académiques.

2. **Exemples côté client** : Pour chaque action serveur, fournissez un exemple de composant/page React qui appelle la route Next.js (via `fetch` ou SWR/TanStack Query pour la gestion des données). Incluez :
   - Gestion des états (chargement, succès, erreur).
   - Affichage des données (listes, formulaires pour CRUD).
   - Un exemple de page complète pour lister et créer des entités (ex. : provinces).

3. **Structure du projet** :
   - Utilisez TypeScript pour le typage (interfaces pour les entités comme Province, Etablissement, etc.).
   - Organisez le code : `/lib/` pour les utilitaires, `/components/` pour les UI, `/pages/` ou `/app/` pour les routes.
   - Variables d'environnement : `.env.local` avec `NEXT_PUBLIC_API_BASE_URL=http://localhost:5000`.
   - Gestion des erreurs : Utilisez des try/catch et des messages d'erreur user-friendly.

4. **Bonnes pratiques** :
   - Sécurité : Validez les inputs côté serveur, évitez les injections.
   - Performance : Cachez les données si possible (ISR ou SWR).
   - Accessibilité : Ajoutez des labels et des messages d'erreur accessibles.
   - Tests : Incluez des exemples de tests unitaires pour les API routes (avec Jest).
   - Déploiement : Assurez-vous que le code soit compatible avec Vercel ou un serveur Node.js.

Générez le code complet et fonctionnel pour une application Next.js basique qui couvre au moins :
- Lister les provinces.
- Créer une province.
- Lister les établissements (vérifiés).
- Créer un établissement.

Fournissez le code sous forme de fichiers organisés (ex. : `pages/api/provinces.ts`, `components/ProvinceList.tsx`), avec des commentaires explicatifs. Si nécessaire, expliquez les choix techniques.