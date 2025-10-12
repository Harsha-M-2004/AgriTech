const express = require('express');
const router = express.Router();
const { db, authenticate } = require('../server');

// ------------------ Buy a crop ------------------
router.post('/buy', authenticate, (req, res) => {
  const { cropId, quantity } = req.body;
  if (!cropId || !quantity) return res.status(400).json({ message: 'Crop ID and quantity required' });

  const getCropSql = 'SELECT * FROM crops WHERE id = ?';
  db.query(getCropSql, [cropId], (err, results) => {
    if (err || results.length === 0) return res.status(404).json({ message: 'Crop not found' });

    const crop = results[0];
    const totalPrice = crop.price * quantity;

    const insertOrderSql = `
      INSERT INTO orders (cropId, buyerId, quantity, totalPrice, status)
      VALUES (?, ?, ?, ?, 'pending')
    `;
    db.query(insertOrderSql, [cropId, req.user.id, quantity, totalPrice], (err, result) => {
      if (err) return res.status(500).json({ message: 'Error creating order' });
      res.status(201).json({ message: 'Order placed successfully', orderId: result.insertId });
    });
  });
});

// ------------------ Buyer: My Orders ------------------
router.get('/my-orders', authenticate, (req, res) => {
  const sql = `
    SELECT o.id, o.quantity, o.totalPrice, o.status, c.cropName, c.price AS cropPrice, u.name AS farmerName
    FROM orders o
    JOIN crops c ON o.cropId = c.id
    JOIN users u ON c.userId = u.id
    WHERE o.buyerId = ?
    ORDER BY o.id DESC
  `;
  db.query(sql, [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

// ------------------ Seller: My Crops & Orders ------------------
router.get('/my-crops', authenticate, (req, res) => {
  const sql = `
    SELECT c.id, c.cropName, c.quantity, c.price, c.description,
           o.id AS orderId, o.quantity AS orderQuantity, o.totalPrice, o.status,
           b.name AS buyerName
    FROM crops c
    LEFT JOIN orders o ON c.id = o.cropId
    LEFT JOIN users b ON o.buyerId = b.id
    WHERE c.userId = ?
    ORDER BY c.id DESC
  `;
  db.query(sql, [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

module.exports = router;
