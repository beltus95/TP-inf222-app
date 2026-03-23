// src/models/articleModel.js
const db = require('../config/database');

/**
 * Récupère tous les articles avec filtres optionnels.
 * @param {Object} filters - { categorie, auteur, date }
 * @returns {Array}
 */
const findAll = ({ categorie, auteur, date } = {}) => {
  let query = 'SELECT * FROM articles WHERE 1=1';
  const params = [];

  if (categorie) {
    query += ' AND LOWER(categorie) = LOWER(?)';
    params.push(categorie);
  }
  if (auteur) {
    query += ' AND LOWER(auteur) = LOWER(?)';
    params.push(auteur);
  }
  if (date) {
    query += ' AND date = ?';
    params.push(date);
  }

  query += ' ORDER BY id DESC';

  const rows = db.prepare(query).all(...params);
  return rows.map(parseTags);
};

/**
 * Récupère un article par son ID.
 * @param {number} id
 * @returns {Object|null}
 */
const findById = (id) => {
  const row = db.prepare('SELECT * FROM articles WHERE id = ?').get(id);
  return row ? parseTags(row) : null;
};

/**
 * Crée un nouvel article.
 * @param {Object} data - { titre, contenu, auteur, date, categorie, tags }
 * @returns {Object} article créé
 */
const create = ({ titre, contenu, auteur, date, categorie, tags }) => {
  const tagsJson = JSON.stringify(Array.isArray(tags) ? tags : []);
  const articleDate = date || new Date().toISOString().split('T')[0];

  const stmt = db.prepare(`
    INSERT INTO articles (titre, contenu, auteur, date, categorie, tags)
    VALUES (?, ?, ?, ?, ?, ?)
  `);

  const result = stmt.run(titre, contenu, auteur, articleDate, categorie || 'Général', tagsJson);
  return findById(result.lastInsertRowid);
};

/**
 * Met à jour un article existant.
 * @param {number} id
 * @param {Object} data
 * @returns {Object|null}
 */
const update = (id, { titre, contenu, categorie, tags }) => {
  const existing = findById(id);
  if (!existing) return null;

  const newTitre    = titre    ?? existing.titre;
  const newContenu  = contenu  ?? existing.contenu;
  const newCategorie = categorie ?? existing.categorie;
  const newTags     = tags !== undefined
    ? JSON.stringify(Array.isArray(tags) ? tags : [])
    : JSON.stringify(existing.tags);

  db.prepare(`
    UPDATE articles
    SET titre = ?, contenu = ?, categorie = ?, tags = ?
    WHERE id = ?
  `).run(newTitre, newContenu, newCategorie, newTags, id);

  return findById(id);
};

/**
 * Supprime un article par son ID.
 * @param {number} id
 * @returns {boolean}
 */
const remove = (id) => {
  const result = db.prepare('DELETE FROM articles WHERE id = ?').run(id);
  return result.changes > 0;
};

/**
 * Recherche des articles par titre ou contenu.
 * @param {string} query
 * @returns {Array}
 */
const search = (query) => {
  const like = `%${query}%`;
  const rows = db.prepare(`
    SELECT * FROM articles
    WHERE titre LIKE ? OR contenu LIKE ?
    ORDER BY id DESC
  `).all(like, like);
  return rows.map(parseTags);
};

// Helper : parse le champ tags (stocké en JSON)
const parseTags = (row) => ({
  ...row,
  tags: (() => {
    try { return JSON.parse(row.tags); } catch { return []; }
  })()
});

module.exports = { findAll, findById, create, update, remove, search };
