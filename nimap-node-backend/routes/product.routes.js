const express = require('express');
const router = express.Router();
const db = require('../db');

// CREATE PRODUCT
router.post('/', (req, res) => {
  const { product_name, category_id } = req.body;

  db.query(
    'INSERT INTO products (product_name, category_id) VALUES (?, ?)',
    [product_name, category_id],
    (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      res.json({
        message: 'Product added',
        product_id: result.insertId
      });
    }
  );
});

// READ PRODUCTS WITH SERVER-SIDE PAGINATION
router.get('/', (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const offset = (page - 1) * limit;

  const sql = `
    SELECT 
      p.product_id,
      p.product_name,
      c.category_id,
      c.category_name
    FROM products p
    JOIN categories c ON p.category_id = c.category_id
    LIMIT ? OFFSET ?
  `;

  db.query(sql, [limit, offset], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    res.json(result);
  });
});

module.exports = router;
