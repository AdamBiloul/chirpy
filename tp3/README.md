# Chirpy • TP3

Le dépôt contient le client React. Le serveur du cours au commit `decbe63` fournit la lecture, la création et les likes. Le fichier [backend.patch](backend.patch) ajoute les trois routes de la partie 4 dans un dépôt séparé.

## Premier lancement

Depuis la racine de Chirpy, dans un premier terminal, installer une copie du backend à côté du client. Ces commandes supposent que le dossier `../chirpy-backend` est disponible pour un nouveau clone.

```sh
git clone https://github.com/REACT2627/backend.git ../chirpy-backend &&
git -C ../chirpy-backend checkout --detach decbe63 &&
git -C ../chirpy-backend apply --check "$PWD/tp3/backend.patch" &&
git -C ../chirpy-backend apply "$PWD/tp3/backend.patch" &&
cd ../chirpy-backend &&
npm ci &&
npm run typecheck &&
DELAY_MS=400 npm run dev
```

Dans un deuxième terminal, depuis la racine du client, démarrer Vite.

```sh
npm ci &&
npm run dev -- --port 5173 --strictPort
```

Ouvrir [Chirpy](http://localhost:5173). Utiliser le compte de démonstration `alice` avec le mot de passe `alice123`, ou `bob` avec `bob123`. Le client utilise par défaut `http://localhost:3001`. Seule l’adresse du serveur peut être configurée avec `VITE_API_URL`.

## Session du navigateur

Le formulaire appelle `POST /auth/login`. Le module `src/api/auth.ts` enregistre le jeton sous la clé `chirpy.token` de localStorage. Le client API le relit à chaque requête authentifiée. Le bouton Déconnexion efface la clé et le cache TanStack Query.

Les données restent disponibles après un rechargement du navigateur. Le serveur les conserve en mémoire. Après un redémarrage du serveur, les identifiants changent. Cliquer sur « Se reconnecter » puis ouvrir une nouvelle session.

## Partie 4

| Action | Requête | Comportement |
| --- | --- | --- |
| Supprimer | `DELETE /posts/:id` | Le serveur vérifie que le compte connecté est l’auteur. |
| Modifier | `PATCH /posts/:id` | Seul l’auteur peut enregistrer le champ `content` de 1 à 280 caractères après suppression des espaces extérieurs. |
| Basculer un favori | `POST /posts/:id/favorite` | Chaque compte a ses propres favoris. La réponse à la lecture expose `favoritedByMe`. |

Ces trois mutations renvoient HTTP 204 en cas de succès. TanStack Query invalide alors la requête `["posts"]`. Le filtre Favoris combine les données du serveur et la recherche, du plus récent au plus ancien.

## Vérifications

```sh
npm run build && npm run lint
sh tp3/test-api.sh
```

Le test utilise Python 3 et les comptes de démonstration Alice et Bob. Il crée une publication temporaire et la supprime à la fin. Pour utiliser un autre port local, le passer en argument.

Dans le navigateur, créer une publication, essayer d’annuler puis enregistrer une modification. Ajouter la publication aux favoris, actualiser et sélectionner à nouveau Favoris. Vérifier le texte, puis retirer le favori et supprimer la publication depuis Récents.

## Likes et pagination

Le compteur de likes change dès le clic dans les pages mises en cache. Si la mutation échoue, le client restaure les champs du like puis redemande les publications au serveur.

Le fil utilise `useInfiniteQuery` et le bouton « Charger plus ». Le serveur applique la recherche et le tri avant de découper le résultat en pages de 10. Par exemple, `GET /posts?limit=10&offset=10&sort=popular` renvoie la deuxième page du classement. L’en-tête `X-Has-More` indique si une page supplémentaire existe. Sans paramètres, la route conserve le comportement initial.
