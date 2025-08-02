# E-commerce Complet

Application e-commerce complète avec frontend et backend Node.js/Express.

## Prérequis

- Node.js (version 14 ou supérieure)
- npm (généralement inclus avec Node.js)

## Installation

1. Clonez le dépôt :
   ```bash
   git clone [URL_DU_REPO]
   cd E-commerce-Complet
   ```

2. Installez les dépendances :
   ```bash
   npm install
   ```

## Configuration

1. Créez un fichier `.env` à la racine du projet :
   ```env
   PORT=3000
   NODE_ENV=development
   ```

## Démarrage en mode développement

```bash
npm run dev
```

Le serveur démarrera sur [http://localhost:3000](http://localhost:3000)

## Démarrage en production

```bash
npm start
```

## Structure du projet

```
E-commerce-Complet/
├── public/                 # Fichiers statiques
│   ├── css/               # Feuilles de style
│   ├── js/                # Fichiers JavaScript
│   ├── images/            # Images
│   └── index.html         # Page d'accueil
├── server.js              # Point d'entrée du serveur
├── package.json           # Dépendances et scripts
└── README.md              # Ce fichier
```

## Fonctionnalités

- [x] Interface utilisateur réactive
- [x] Gestion du panier
- [x] Pages de produits
- [x] Recherche de produits
- [ ] Authentification utilisateur (à venir)
- [ ] Paiement en ligne (à venir)

## Licence

Ce projet est sous licence MIT.
