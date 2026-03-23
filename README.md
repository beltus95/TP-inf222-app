# 📝 Blog API – INF222 EC1 TAF1

API Backend complète pour un Blog simple, développée avec **Node.js (Express)** et **SQLite**.

---

## 📦 Technologies utilisées

| Technologie        | Rôle                         |
|--------------------|------------------------------|
| Node.js + Express  | Serveur HTTP & routing       |
| better-sqlite3     | Base de données SQLite       |
| swagger-ui-express | Documentation interactive    |
| swagger-jsdoc      | Génération spec OpenAPI 3.0  |
| cors               | Gestion des CORS             |

---

## 🚀 Installation & Lancement

### Prérequis
- Node.js >= 18.x
- npm >= 9.x

### Étapes

```bash
# 1. Cloner le dépôt
git clone https://github.com/<votre-username>/blog-api.git
cd blog-api

# 2. Installer les dépendances
npm install

# 3. Démarrer le serveur
npm start

# Ou en mode développement (rechargement auto)
npm run dev
```

Le serveur démarre sur **http://localhost:3000**

---

## 📖 Documentation Swagger

Ouvrir dans le navigateur : **http://localhost:3000/api-docs**

---

## 🔌 Endpoints de l'API

### Base URL : `http://localhost:3000/api`

| Méthode | Endpoint                        | Description                          |
|---------|---------------------------------|--------------------------------------|
| GET     | `/articles`                     | Lister tous les articles             |
| GET     | `/articles?categorie=Tech`      | Filtrer par catégorie                |
| GET     | `/articles?auteur=Alice`        | Filtrer par auteur                   |
| GET     | `/articles?date=2026-03-22`     | Filtrer par date                     |
| POST    | `/articles`                     | Créer un article                     |
| GET     | `/articles/:id`                 | Récupérer un article par ID          |
| PUT     | `/articles/:id`                 | Modifier un article                  |
| DELETE  | `/articles/:id`                 | Supprimer un article                 |
| GET     | `/articles/search?query=texte`  | Rechercher dans titre/contenu        |

---

## 📋 Exemples d'utilisation

### Créer un article – `POST /api/articles`

**Corps de la requête (JSON) :**
```json
{
  "titre": "Introduction à Node.js",
  "contenu": "Node.js est un environnement d'exécution JavaScript côté serveur...",
  "auteur": "Charles",
  "date": "2026-03-22",
  "categorie": "Développement",
  "tags": ["nodejs", "javascript", "backend"]
}
```

**Réponse (201 Created) :**
```json
{
  "message": "Article créé avec succès.",
  "article": {
    "id": 1,
    "titre": "Introduction à Node.js",
    "contenu": "Node.js est un environnement...",
    "auteur": "Charles",
    "date": "2026-03-22",
    "categorie": "Développement",
    "tags": ["nodejs", "javascript", "backend"]
  }
}
```

---

### Lister les articles – `GET /api/articles`

**Réponse (200 OK) :**
```json
{
  "articles": [
    {
      "id": 1,
      "titre": "Introduction à Node.js",
      "auteur": "Charles",
      "date": "2026-03-22",
      "categorie": "Développement",
      "tags": ["nodejs", "javascript"]
    }
  ]
}
```

---

### Récupérer un article – `GET /api/articles/1`

**Réponse (200 OK) :**
```json
{
  "article": {
    "id": 1,
    "titre": "Introduction à Node.js",
    "contenu": "Node.js est...",
    "auteur": "Charles",
    "date": "2026-03-22",
    "categorie": "Développement",
    "tags": ["nodejs"]
  }
}
```

---

### Modifier un article – `PUT /api/articles/1`

**Corps :**
```json
{
  "titre": "Node.js – Guide complet",
  "categorie": "Backend"
}
```

**Réponse (200 OK) :**
```json
{
  "message": "Article mis à jour avec succès.",
  "article": { ... }
}
```

---

### Supprimer un article – `DELETE /api/articles/1`

**Réponse (200 OK) :**
```json
{
  "message": "Article 1 supprimé avec succès."
}
```

---

### Rechercher – `GET /api/articles/search?query=node`

**Réponse (200 OK) :**
```json
{
  "articles": [
    { "id": 1, "titre": "Introduction à Node.js", ... }
  ]
}
```

---

## ⚠️ Codes HTTP utilisés

| Code | Signification             |
|------|---------------------------|
| 200  | OK – Succès               |
| 201  | Created – Créé            |
| 400  | Bad Request – Erreur client|
| 404  | Not Found – Introuvable   |
| 500  | Internal Server Error     |

---

## 🏗️ Structure du projet

```
blog-api/
├── data/
│   └── blog.db              # Base de données SQLite (auto-générée)
├── src/
│   ├── app.js               # Point d'entrée
│   ├── config/
│   │   ├── database.js      # Connexion & initialisation SQLite
│   │   └── swagger.js       # Configuration OpenAPI/Swagger
│   ├── controllers/
│   │   └── articleController.js
│   ├── models/
│   │   └── articleModel.js
│   └── routes/
│       └── articleRoutes.js
├── package.json
└── README.md
```

---

## 🌐 Déploiement (optionnel)

Le projet peut être déployé sur **Railway** ou **Render** :

1. Pousser le code sur GitHub
2. Connecter le dépôt à Railway/Render
3. Définir la variable `PORT` dans les paramètres d'environnement
4. Lancer avec `npm start`
