const express = require('express');
const router = express.Router();
const { db } = require('../server');

// Get all resources
router.get('/resources', (req, res) => {
  db.query('SELECT * FROM resources', (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

// Add resource (Admin/Future enhancement)
router.post('/add-resource', (req, res) => {
  const { title, description, link } = req.body;
  if (!title) return res.status(400).json({ message: 'Title is required' });

  db.query(
    'INSERT INTO resources (title, description, link) VALUES (?,?,?)',
    [title, description, link],
    (err, result) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.json({ message: 'Resource added successfully' });
    }
  );
});

module.exports = router;
