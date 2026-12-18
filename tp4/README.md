# Chirpy TP4 · Persistance SQLite

Le [patch du serveur](backend.patch) inclut les adaptations du TP3 et le stockage SQLite. Il s’applique au backend du cours au commit `decbe63` sans autre patch. Utiliser Node 22.22 ou ultérieur. SQLite est intégré à Node.

## Sur une nouvelle machine

Depuis la racine du frontend, choisir un dossier voisin libre pour le serveur. Conserver toute installation existante contenant des données.

```sh
git clone https://github.com/REACT2627/backend.git ../chirpy-backend &&
git -C ../chirpy-backend checkout --detach decbe63 &&
git -C ../chirpy-backend apply --check "$PWD/tp4/backend.patch" &&
git -C ../chirpy-backend apply "$PWD/tp4/backend.patch" &&
cd ../chirpy-backend &&
npm ci &&
npm run typecheck &&
npm run build &&
node ../chirpy/tp4/test-persistence.mjs
```

## Lancement habituel

Dans le dossier du serveur, lancer `DELAY_MS=400 npm run dev`. Dans le dossier du frontend, installer les dépendances avec `npm ci` au premier lancement puis exécuter `npm run dev -- --port 5173 --strictPort`. Ouvrir [Chirpy](http://localhost:5173).

## Données

Le serveur crée `data/chirpy.sqlite` dans son propre dossier. Les tables users, posts, likes, favorites et follows conservent les données entre deux lancements. La création des comptes et posts de démonstration ne se produit que si la table users est vide. Les suppressions restent effectives. Pour sauvegarder les données, arrêter le serveur et copier le fichier SQLite dans un emplacement privé. Le fichier est exclu de Git.

Les sessions restent utilisables jusqu’à expiration si le secret JWT reste identique. La liste des abonnements est accessible avec `GET /users/me/following`. Les requêtes `PUT` et `DELETE` sur `/users/me/following/:id` ajoutent ou retirent une relation. Le serveur déduit le compte actif du token. La clé composée empêche les doublons. Au démarrage, SQLite ajoute la table follows aux bases existantes sans toucher aux données précédentes.

Le test de persistance démarre trois fois le serveur compilé sur le port 39451 avec une base temporaire distincte. Il contrôle le compte, la session, la publication modifiée, les likes, les favoris, le suivi et le désabonnement, la suppression et l’absence de doublons.
