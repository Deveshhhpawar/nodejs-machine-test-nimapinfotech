const express = require('express');
const router = express.Router();
const db = require('../db');

// CREATE CATEGORY
router.post('/', (req, res) => {
  const { category_name } = req.body;

  db.query(
    'INSERT INTO categories (category_name) VALUES (?)',
    [category_name],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        message: 'Category added',
        category_id: result.insertId
      });
    }
  );
});

// READ ALL CATEGORIES
router.get('/', (req, res) => {
  db.query('SELECT * FROM categories', (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(result);
  });
});

// UPDATE CATEGORY
router.put('/:id', (req, res) => {
  const { category_name } = req.body;
  const { id } = req.params;

  db.query(
    'UPDATE categories SET category_name = ? WHERE category_id = ?',
    [category_name, id],
    (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: 'Category updated' });
    }
  );
});

// DELETE CATEGORY
router.delete('/:id', (req, res) => {
  const { id } = req.params;

  db.query(
    'DELETE FROM categories WHERE category_id = ?',
    [id],
    (err) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({ message: 'Category deleted' });
    }
  );
});

module.exports = router;
