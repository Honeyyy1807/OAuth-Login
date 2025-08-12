const express = require('express');
const { getUsers } = require('../controllers/userController');
const bcrypt = require('bcrypt');
const User = require('../models/user');

const router = express.Router();

router.get('/', getUsers);

router.get('/signup', (req, res) => {
  res.render('signup');
});


router.post('/signup', async (req, res) => {
  try {
    const { username, password } = req.body;


    const existingUser = await User.findOne({ where: { username } });
    if (existingUser) {
      return res.send('Username already exists.');
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await User.create({ username, password: hashedPassword });
    
    res.redirect('/users'); 
  } catch (err) {
    console.error(err);
    res.status(500).send('Error creating user');
  }
});

module.exports = router;
