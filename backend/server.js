const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// --- MySQL Connection ---
const db = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
});

// ✅ Test DB connection on startup
db.getConnection((err, connection) => {
  if (err) {
    console.error('❌ Database connection failed:', err);
  } else {
    console.log('✅ Database connected successfully!');
    connection.release();
  }
});

// --- JWT Authentication middleware ---
const authenticate = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Unauthorized: Token missing' });

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) {
      console.error('JWT verification failed:', err);
      return res.status(401).json({ message: 'Invalid token' });
    }
    req.user = decoded;
    next();
  });
};

// ------------------ Test Routes ------------------
app.get('/', (req, res) => {
  res.send('Backend is running successfully!');
});

app.get('/api', (req, res) => {
  res.send('API is running successfully!');
});

// ------------------ User Routes ------------------
app.post('/api/register', (req, res) => {
  const { name, email, password, userType } = req.body;
  if (!name || !email || !password || !userType) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const checkUserSql = 'SELECT * FROM users WHERE email = ?';
  db.query(checkUserSql, [email], async (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (result.length > 0) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const sql = 'INSERT INTO users (name, email, password, userType) VALUES (?, ?, ?, ?)';
    db.query(sql, [name, email, hashedPassword, userType], (err) => {
      if (err) return res.status(500).json({ message: 'Database error' });
      res.status(201).json({ message: 'User registered successfully' });
    });
  });
});

app.post('/api/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'Email and password required' });

  const sql = 'SELECT * FROM users WHERE email = ?';
  db.query(sql, [email], async (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (result.length === 0) return res.status(400).json({ message: 'User not found' });

    const user = result[0];
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid password' });

    const token = jwt.sign(
      { id: user.id, name: user.name, email: user.email, userType: user.userType },
      process.env.JWT_SECRET,
      { expiresIn: '1d' }
    );

    res.json({ message: 'Login successful', token });
  });
});

// ------------------ Crop Routes ------------------
app.post('/api/crops', authenticate, (req, res) => {
  const { cropName, quantity, price, description } = req.body;
  if (!cropName || !quantity || !price || !description) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  const sql = 'INSERT INTO crops (cropName, quantity, price, description, userId) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [cropName, quantity, price, description, req.user.id], (err, result) => {
    if (err) return res.status(500).json({ message: 'Error adding crop', error: err });
    res.status(201).json({ message: 'Crop added successfully', cropId: result.insertId });
  });
});

app.get('/api/crops', (req, res) => {
  const sql = 'SELECT * FROM crops';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    res.json(results);
  });
});

app.get('/api/my-crops', authenticate, (req, res) => {
  if (!req.user?.id) return res.status(401).json({ message: 'Unauthorized - user missing' });

  const sql = 'SELECT * FROM crops WHERE userId = ?';
  db.query(sql, [req.user.id], (err, results) => {
    if (err) {
      console.error('❌ Error fetching my crops:', err);
      return res.status(500).json({ message: 'Database error' });
    }

    res.json(results.length ? results : []);
  });
});

// ------------------ Buy Crop ------------------
app.post('/api/buy-crop', authenticate, (req, res) => {
  const { cropId, quantity } = req.body;
  if (!cropId || !quantity || quantity <= 0) {
    return res.status(400).json({ message: 'Invalid quantity' });
  }

  const getCropSql = 'SELECT * FROM crops WHERE id = ?';
  db.query(getCropSql, [cropId], (err, result) => {
    if (err) {
      console.error('Error fetching crop:', err);
      return res.status(500).json({ message: 'Database error fetching crop' });
    }
    if (result.length === 0) return res.status(404).json({ message: 'Crop not found' });

    const crop = result[0];
    if (quantity > crop.quantity) return res.status(400).json({ message: 'Quantity exceeds available stock' });

    const totalPrice = quantity * crop.price;

    const insertOrderSql = 'INSERT INTO orders (cropId, buyerId, quantity, totalPrice, status, createdAt) VALUES (?, ?, ?, ?, ?, NOW())';
    db.query(insertOrderSql, [cropId, req.user.id, quantity, totalPrice, 'pending'], (err2, orderResult) => {
      if (err2) {
        console.error('Error inserting order:', err2);
        return res.status(500).json({ message: 'Database error placing order' });
      }

      const updateCropSql = 'UPDATE crops SET quantity = quantity - ? WHERE id = ?';
      db.query(updateCropSql, [quantity, cropId], (err3) => {
        if (err3) {
          console.error('Error updating crop quantity:', err3);
          return res.status(500).json({ message: 'Database error updating crop' });
        }

        res.json({ message: 'Order placed successfully', orderId: orderResult.insertId });
      });
    });
  });
});

// ------------------ My Orders Route ------------------
app.get('/api/my-orders', authenticate, (req, res) => {
  const sql = `
    SELECT o.id, o.cropId, c.cropName, o.quantity, o.totalPrice AS price, o.status, o.createdAt
    FROM orders o
    JOIN crops c ON o.cropId = c.id
    WHERE o.buyerId = ?
    ORDER BY o.createdAt DESC
  `;

  db.query(sql, [req.user.id], (err, results) => {
    if (err) {
      console.error('❌ Error fetching my orders:', err);
      return res.status(500).json({ message: 'Database error fetching orders' });
    }
    res.json(results.length ? results : []);
  });
});

// ------------------ Received Orders Route ------------------
app.get('/api/received-orders', authenticate, (req, res) => {
  const sql = `
    SELECT o.id, o.cropId, o.quantity, o.totalPrice AS price, o.status, o.createdAt, u.name AS buyerName, c.cropName
    FROM orders o
    JOIN crops c ON o.cropId = c.id
    JOIN users u ON o.buyerId = u.id
    WHERE c.userId = ?
    ORDER BY o.createdAt DESC
  `;

  db.query(sql, [req.user.id], (err, results) => {
    if (err) {
      console.error('❌ Error fetching received orders:', err);
      return res.status(500).json({ message: 'Database error fetching received orders', error: err });
    }
    res.json(results.length ? results : []);
  });
});

// ------------------ Resources Routes (READONLY DEFAULT ONLY) ------------------

// Get all resources (readonly, default)
app.get('/api/resources', (req, res) => {
  const sql = 'SELECT * FROM resources ORDER BY createdAt DESC';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('❌ Error fetching resources:', err);
      return res.status(500).json({ message: 'Database error fetching resources' });
    }
    res.json(results.length ? results : []);
  });
});

// ❌ Removed adding resources & user-specific resource routes

// Default resources seeding
const defaultResources = [
  { resourceName: 'Urea Fertilizer', description: 'Nitrogen-based fertilizer for better crop growth.', price: 500 },
  { resourceName: 'DAP Fertilizer', description: 'Phosphorus-rich fertilizer for stronger roots.', price: 600 },
  { resourceName: 'Maize Seeds', description: 'High-yield maize seeds suitable for all seasons.', price: 200 },
  { resourceName: 'Wheat Seeds', description: 'Certified wheat seeds for healthy crops.', price: 180 },
  { resourceName: 'Pesticides', description: 'Protect crops from pests and insects.', price: 250 },
  { resourceName: 'Organic Compost', description: 'Natural compost to improve soil fertility.', price: 100 },
  { resourceName: 'Potash Fertilizer', description: 'Enhances flowering and fruit quality.', price: 450 },
  { resourceName: 'Neem Cake', description: 'Organic pest repellent and soil nutrient.', price: 120 },
  { resourceName: 'Bone Meal', description: 'Natural fertilizer high in phosphorus.', price: 150 },
  { resourceName: 'Green Manure', description: 'Improves soil fertility naturally.', price: 180 },
];

// Insert default resources if table is empty
db.query('SELECT COUNT(*) AS count FROM resources', (err, result) => {
  if (err) return console.error('Error checking resources table:', err);

  if (result[0].count === 0) {
    console.log('Seeding default resources...');
    defaultResources.forEach((res) => {
      const sql = 'INSERT INTO resources (resourceName, description, price) VALUES (?, ?, ?)';
      db.query(sql, [res.resourceName, res.description, res.price], (err) => {
        if (err) console.error('Error inserting resource:', err);
      });
    });
  }
});

// ------------------ Marketplace Routes ------------------
const marketplaceRoutes = require('./routes/marketplace');
app.use('/api/marketplace', marketplaceRoutes);

// ------------------ Protected Route Example ------------------
app.get('/api/profile', authenticate, (req, res) => {
  res.json({ message: 'This is a protected route', user: req.user });
});

// ------------------ Start Server ------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// ✅ Export for use in routes
module.exports = { db, authenticate };
