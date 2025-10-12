const express = require('express');
const router = express.Router();
const { db } = require('../server'); // <-- change './server' to '../server'
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, authenticate } = require('../server'); // Correct relative path


router.post('/register', (req, res) => {
  const { name, email, password, userType } = req.body;
  if (!name || !email || !password || !userType) 
    return res.status(400).json({ message: 'All fields required' });

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, result) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (result.length > 0) return res.status(400).json({ message: 'Email already exists' });

    const hashedPassword = bcrypt.hashSync(password, 10);
    db.query(
      'INSERT INTO users (name, email, password, userType) VALUES (?,?,?,?)', 
      [name, email, hashedPassword, userType], 
      (err, result) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        res.json({ message: 'User registered successfully' });
      }
    );
  });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ message: 'All fields required' });

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) return res.status(500).json({ message: 'Database error' });
    if (results.length === 0) return res.status(400).json({ message: 'Invalid credentials' });

    const user = results[0];
    const isValid = bcrypt.compareSync(password, user.password);
    if (!isValid) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign(
      { id: user.id, userType: user.userType }, 
      process.env.JWT_SECRET, 
      { expiresIn: '1d' }
    );
    res.json({ token, user: { id: user.id, name: user.name, email: user.email, userType: user.userType } });
  });
});

module.exports = router;
