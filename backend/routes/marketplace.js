// routes/marketplace.js
const express = require('express');
const router = express.Router();
const { db } = require('../server'); // Use exported db

// Get all crops for marketplace (all users)
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM crops';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

module.exports = router;
