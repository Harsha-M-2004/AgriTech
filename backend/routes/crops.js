// backend/routes/crops.js
const express = require('express');
const router = express.Router();
const { db, authenticate } = require('../server'); // use exported db & authenticate

// Add a crop
router.post('/', authenticate, (req, res) => {
  const { cropName, quantity, price, description } = req.body;

  if (!cropName || !quantity || !price || !description) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = `
    INSERT INTO crops (cropName, quantity, price, description, userId)
    VALUES (?, ?, ?, ?, ?)
  `;

  db.query(sql, [cropName, quantity, price, description, req.user.id], (err, result) => {
    if (err) {
      console.error('Error inserting crop:', err);
      return res.status(500).json({ message: 'Error adding crop', error: err });
    }
    res.status(201).json({ message: 'Crop added successfully', cropId: result.insertId });
  });
});

// Get all crops
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM crops';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching crops:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
});

// Get crops for logged-in user
router.get('/my-crops', authenticate, (req, res) => {
  const sql = 'SELECT * FROM crops WHERE userId = ?';
  db.query(sql, [req.user.id], (err, results) => {
    if (err) {
      console.error('Error fetching my crops:', err);
      return res.status(500).json({ message: 'Database error' });
    }
    res.json(results);
  });
});

module.exports = router;
