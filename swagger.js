// src/config/swagger.js
const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'Blog API – INF222 EC1 TAF1',
      version: '1.0.0',
      description:
        'API Backend pour un Blog Simple avec gestion complète des articles.\n\n' +
        '**Endpoints disponibles :**\n' +
        '- `POST /api/articles` – Créer un article\n' +
        '- `GET /api/articles` – Lister les articles (filtres: categorie, auteur, date)\n' +
        '- `GET /api/articles/:id` – Récupérer un article\n' +
        '- `PUT /api/articles/:id` – Modifier un article\n' +
        '- `DELETE /api/articles/:id` – Supprimer un article\n' +
        '- `GET /api/articles/search?query=` – Rechercher des articles',
      contact: {
        name: 'INF222 – EC1 Développement Backend'
      }
    },
    servers: [
      { url: 'http://localhost:3000', description: 'Serveur local de développement' }
    ],
    components: {
      schemas: {
        Article: {
          type: 'object',
          properties: {
            id:        { type: 'integer',  example: 1 },
            titre:     { type: 'string',   example: 'Introduction au Web' },
            contenu:   { type: 'string',   example: 'Le développement web est...' },
            auteur:    { type: 'string',   example: 'Charles' },
            date:      { type: 'string',   format: 'date', example: '2026-03-18' },
            categorie: { type: 'string',   example: 'Technologie' },
            tags:      { type: 'array', items: { type: 'string' }, example: ['web', 'intro'] }
          }
        },
        ArticleInput: {
          type: 'object',
          required: ['titre', 'contenu', 'auteur'],
          properties: {
            titre:     { type: 'string',  example: 'Apprendre Node.js' },
            contenu:   { type: 'string',  example: 'Node.js est un environnement...' },
            auteur:    { type: 'string',  example: 'Alice' },
            date:      { type: 'string',  format: 'date', example: '2026-03-22' },
            categorie: { type: 'string',  example: 'Développement' },
            tags:      { type: 'array', items: { type: 'string' }, example: ['nodejs', 'backend'] }
          }
        },
        ArticleUpdate: {
          type: 'object',
          properties: {
            titre:     { type: 'string',  example: 'Titre modifié' },
            contenu:   { type: 'string',  example: 'Contenu modifié...' },
            categorie: { type: 'string',  example: 'Web' },
            tags:      { type: 'array', items: { type: 'string' }, example: ['update'] }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJsdoc(options);
