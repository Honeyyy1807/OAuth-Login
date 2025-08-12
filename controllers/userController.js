const User = require('../models/user');

exports.getUsers = async (req, res) => {
  if (!req.isAuthenticated()) {
    return res.redirect('/login');
  }

  const page = parseInt(req.query.page) || 1;
  const limit = 10;
  const offset = (page - 1) * limit;

  const { count, rows: users } = await User.findAndCountAll({
    limit,
    offset,
    order: [['id', 'ASC']]
  });

  const totalPages = Math.ceil(count / limit);

  res.render('users', {
    users,
    currentPage: page,
    totalPages
  });
};
