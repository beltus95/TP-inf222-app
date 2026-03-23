// src/app.js
const express = require('express');
const cors    = require('cors');
const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./config/swagger');

const articleRoutes = require('./routes/articleRoutes');

const app  = express();
const PORT = process.env.PORT || 3000;

// ─── Middlewares ────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ─── Documentation Swagger ──────────────────────────────────────────────────
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec, {
  customSiteTitle: 'Blog API – INF222',
  swaggerOptions: { persistAuthorization: true }
}));

// ─── Routes ─────────────────────────────────────────────────────────────────
app.use('/api/articles', articleRoutes);

// Route racine
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Blog API – INF222 EC1 TAF1',
    documentation: `http://localhost:${PORT}/api-docs`,
    endpoints: {
      'GET    /api/articles':               'Lister tous les articles',
      'POST   /api/articles':               'Créer un article',
      'GET    /api/articles/:id':           'Récupérer un article par ID',
      'PUT    /api/articles/:id':           'Modifier un article',
      'DELETE /api/articles/:id':           'Supprimer un article',
      'GET    /api/articles/search?query=': 'Rechercher des articles'
    }
  });
});

// Middleware 404
app.use((req, res) => {
  res.status(404).json({ message: `Route '${req.originalUrl}' introuvable.` });
});

// Middleware erreurs globales
app.use((err, req, res, next) => {
  console.error('Erreur non gérée :', err);
  res.status(500).json({ message: 'Erreur serveur interne.' });
});

// ─── Démarrage ───────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🚀 Serveur démarré sur http://localhost:${PORT}`);
  console.log(`📖 Documentation Swagger : http://localhost:${PORT}/api-docs\n`);
});

module.exports = app;
