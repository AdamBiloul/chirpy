# Chirpy · React MBDS

Chirpy est un réseau social développé en React et TypeScript. On peut publier, modifier ou supprimer ses messages, suivre des auteurs, aimer des publications et les conserver dans ses favoris.

[Énoncé du TP4](https://github.com/REACT2627/tp4) · [Installation du serveur SQLite](tp4/README.md) · [Archive du TP3](tp3/README.md)

## Démarrage

Utiliser Node.js 22.22 ou ultérieur et npm. Le client et le serveur fonctionnent dans deux dossiers voisins. Sur une nouvelle machine, suivre d’abord [la procédure du TP4](tp4/README.md) pour installer et adapter le serveur du cours. Le patch TP4 inclut les modifications du TP3.

Dans un terminal ouvert à la racine de Chirpy, démarrer le serveur déjà installé.

```sh
cd ../chirpy-backend
DELAY_MS=400 npm run dev
```

Dans un second terminal à la racine de Chirpy, installer les dépendances au premier lancement puis démarrer le client.

```sh
npm ci
npm run dev -- --port 5173 --strictPort
```

Ouvrir [Chirpy](http://localhost:5173). Les comptes de démonstration incluent `alice` avec `alice123` et `bob` avec `bob123`. L’API utilise par défaut `http://localhost:3001`. Pour changer cette adresse, définir `VITE_API_URL` dans un fichier local `.env.local` puis relancer Vite.

## Pages et fonctionnement

| URL | Fonction |
| --- | --- |
| `/login` | Connexion et retour à la page demandée |
| `/register` | Inscription avec validation Zod |
| `/feed` | Fil protégé avec recherche, tri, pagination, favoris et abonnements |
| `/profile/:username` | Profil protégé avec tous les posts et le total des likes reçus |
| Autre URL | Page 404 et lien vers le fil |

React Router 8 gère les routes et les liens actifs. Le contexte d’authentification vérifie la session au chargement et réagit aux réponses 401 authentifiées. TanStack Query partage les publications et recharge les abonnements après chaque changement. Le cache est vidé au changement de compte.

SQLite conserve les comptes, les posts, les likes, les favoris et les abonnements dans `chirpy-backend/data/chirpy.sqlite`. Cette base locale et les secrets de session restent hors du dépôt.

## Vérifications

Depuis la racine du client, exécuter les commandes suivantes. Le test du serveur utilise une base temporaire et deux redémarrages.

```sh
npm run build && npm run lint
cd ../chirpy-backend
npm run typecheck && npm run build && node ../chirpy/tp4/test-persistence.mjs
```

Pour vérifier manuellement, ouvrir `/profile/bob` en étant déconnecté, se connecter avec Alice et vérifier le retour au profil. Revenir au fil, suivre Bob puis redémarrer le serveur et actualiser. Le bouton doit afficher « Suivi ». Se connecter avec Bob pour vérifier que les abonnements sont propres à chaque compte.
