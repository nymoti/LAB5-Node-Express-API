# LAB 5 : API REST CRUD avec Node.js et Express (stockage en mémoire)

API REST de gestion de produits avec Node.js et Express, organisée en couches, avec validation des données et documentation Swagger. Les produits sont stockés en mémoire.

## Prérequis

- Node.js 18 ou plus récent (testé avec Node.js 24)
- npm

## Installation et lancement

```bash
npm install
cp .env.example .env
npm start
```

Le serveur affiche `Serveur démarré sur le port 3000`.

| Script | Commande | Rôle |
|--------|----------|------|
| `npm start` | `node src/server.js` | Lance le serveur |
| `npm run dev` | `node --watch src/server.js` | Relance le serveur à chaque modification |
| `npm run swagger` | `node swagger.js` | Génère seulement la documentation |
| `npm test` | `node --test` | Lance les tests automatisés |

## Structure

```text
swagger.js                         génération de la documentation (swagger-autogen)
tests/
├── product.model.test.js          tests de Product.validate()
└── products.api.test.js           tests des endpoints avec supertest
src/
├── server.js                      point d'entrée : génère la doc puis lance le serveur
├── app.js                         application Express (routes, Swagger, erreurs), sans listen()
├── models/product.model.js        classe Product et validate()
├── repositories/product.repository.js   tableau en mémoire, 3 produits au départ
├── services/product.service.js    logique métier, erreurs 400 et 404
├── controllers/product.controller.js    getAll, getById, create, update, patch, remove
├── middlewares/validator.middleware.js  validateId, validateProduct, validateProductPatch
├── middlewares/error.middleware.js      errorHandler et route non trouvée
├── routes/product.routes.js       routes /api/products avec annotations #swagger
└── docs/swagger-output.json       documentation générée au démarrage
```

## Endpoints

| Méthode | URL | Statut |
|---------|-----|--------|
| GET | `/api/products` | 200 |
| GET | `/api/products/:id` | 200, 400 si l'id n'est pas un entier, 404 |
| POST | `/api/products` | 201, 400 |
| PUT | `/api/products/:id` | 200, 400, 404 |
| PATCH | `/api/products/:id` | 200, 400, 404 |
| DELETE | `/api/products/:id` | 204, 404 |
| toute autre route | | 404 `{ "error": "Route non trouvée" }` |

Règles de validation : `name` obligatoire, `price` nombre supérieur ou égal à 0, `stock` entier supérieur ou égal à 0. Avec PATCH, seuls les champs envoyés sont vérifiés.

## Documentation Swagger

- Interface : http://localhost:3000/api-docs
- JSON : http://localhost:3000/api-docs.json

La documentation est générée dans `src/docs/swagger-output.json` à chaque démarrage. `swagger-autogen` est une dépendance normale et non de développement, car `server.js` l'utilise à l'exécution.

## Tests

### Tests automatisés

```bash
npm test
```

18 tests avec le lanceur intégré de Node.js (`node:test`) et `supertest` :

- `Product.validate()` : produit valide, prix et stock à 0, champs invalides ou manquants ;
- GET : liste, lecture par id, id `1abc` (400), produit `999` (404) ;
- POST, PUT, PATCH et DELETE : création (201), corps invalide et JSON mal formé (400), remplacement complet, modification du prix seul, suppression (204) puis 404 ;
- route inconnue (404 « Route non trouvée ») et documentation Swagger servie sur `/api-docs.json`.

`supertest` appelle l'application exportée par `src/app.js` sans démarrer de serveur.

### Postman

Avec Postman : importer `postman/Lab5-Node-API.postman_collection.json`, puis lancer **Run collection**, le serveur étant démarré.

En ligne de commande :

```bash
npx newman run postman/Lab5-Node-API.postman_collection.json
```

Sous Windows PowerShell 5.1, les commandes `curl -d '{"name":...}'` échouent : PowerShell retire les guillemets du JSON et le serveur répond 400. Il faut utiliser Postman, ou échapper les guillemets (`\"name\"`).

## Remarques

- Les données sont en mémoire : elles reviennent à l'état initial à chaque redémarrage.
- Un nouvel id vaut le dernier id + 1. Si l'on supprime le dernier produit puis qu'on en crée un autre, il reçoit le même id.

## Exécution

**Démarrage du serveur** : le serveur écoute sur le port 3000 et la documentation est générée.

![Démarrage](docs/captures/01-demarrage.png)

**Démonstration des endpoints** : GET, POST, PUT, PATCH et DELETE, puis les cas d'erreur : id `1abc` (400), produit `999` (404), corps invalide (400), JSON mal formé (400) et route inconnue (404).

![Démonstration](docs/captures/02-demonstration.png)

**Collection Postman exécutée avec Newman** : 10 requêtes et 16 assertions, aucun échec.

![Tests Newman](docs/captures/03-tests-newman.png)

**Swagger UI** : la documentation « API Produits » sur `/api-docs`, avec les 6 opérations sur `/api/products`.

![Swagger UI](docs/captures/04-swagger.png)

**Tests automatisés** : `npm test` exécute les 18 tests, tous réussis.

![Tests automatisés](docs/captures/05-tests-automatises.png)
