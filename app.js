const express = require('express');
const session = require('express-session');
const passport = require('passport');
const path = require('path');
const sequelize = require('./config/sequelize');
require('./controllers/authController');

const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));

app.use(session({
  secret: process.env.SESSION_SECRET || 'keyboardcat',
  resave: false,
  saveUninitialized: false
}));
app.use(passport.initialize());
app.use(passport.session());

sequelize.sync();

app.get('/login', (req, res) => res.render('login'));
app.use(express.urlencoded({ extended: true }));

app.use('/auth', authRoutes);
app.use('/users', userRoutes);

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
