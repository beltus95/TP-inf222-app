// src/controllers/articleController.js
const Article = require('../models/articleModel');

// GET /api/articles
const getArticles = (req, res) => {
  try {
    const { categorie, auteur, date } = req.query;
    const articles = Article.findAll({ categorie, auteur, date });
    return res.status(200).json({ articles });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur interne.' });
  }
};

// GET /api/articles/search?query=texte
const searchArticles = (req, res) => {
  try {
    const { query } = req.query;
    if (!query || query.trim() === '') {
      return res.status(400).json({ message: 'Le paramètre "query" est requis.' });
    }
    const articles = Article.search(query.trim());
    return res.status(200).json({ articles });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur interne.' });
  }
};

// GET /api/articles/:id
const getArticleById = (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'ID invalide.' });
    }
    const article = Article.findById(id);
    if (!article) {
      return res.status(404).json({ message: `Article avec l'ID ${id} introuvable.` });
    }
    return res.status(200).json({ article });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur interne.' });
  }
};

// POST /api/articles
const createArticle = (req, res) => {
  try {
    const { titre, contenu, auteur, date, categorie, tags } = req.body;

    // Validation manuelle
    if (!titre || titre.trim() === '') {
      return res.status(400).json({ message: 'Le titre est obligatoire.' });
    }
    if (!contenu || contenu.trim() === '') {
      return res.status(400).json({ message: 'Le contenu est obligatoire.' });
    }
    if (!auteur || auteur.trim() === '') {
      return res.status(400).json({ message: 'L\'auteur est obligatoire.' });
    }

    const article = Article.create({
      titre: titre.trim(),
      contenu: contenu.trim(),
      auteur: auteur.trim(),
      date,
      categorie: categorie?.trim(),
      tags
    });

    return res.status(201).json({
      message: 'Article créé avec succès.',
      article
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur interne.' });
  }
};

// PUT /api/articles/:id
const updateArticle = (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'ID invalide.' });
    }

    const { titre, contenu, categorie, tags } = req.body;

    const updated = Article.update(id, { titre, contenu, categorie, tags });
    if (!updated) {
      return res.status(404).json({ message: `Article avec l'ID ${id} introuvable.` });
    }

    return res.status(200).json({
      message: 'Article mis à jour avec succès.',
      article: updated
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur interne.' });
  }
};

// DELETE /api/articles/:id
const deleteArticle = (req, res) => {
  try {
    const id = parseInt(req.params.id, 10);
    if (isNaN(id)) {
      return res.status(400).json({ message: 'ID invalide.' });
    }

    const deleted = Article.remove(id);
    if (!deleted) {
      return res.status(404).json({ message: `Article avec l'ID ${id} introuvable.` });
    }

    return res.status(200).json({ message: `Article ${id} supprimé avec succès.` });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: 'Erreur serveur interne.' });
  }
};

module.exports = {
  getArticles,
  searchArticles,
  getArticleById,
  createArticle,
  updateArticle,
  deleteArticle
};
