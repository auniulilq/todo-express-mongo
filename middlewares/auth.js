const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { error } = require('../utils/responses');

const auth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer '))
    return error(res, 'No token provided', 401);

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    if (!user) return error(res, 'User not found', 401);
    req.user = user;
    next();
  } catch (err) {
    return error(res, 'Token invalid or expired', 401);
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) return error(res, 'Not authenticated', 401);
    if (!roles.includes(req.user.role)) return error(res, 'Forbidden', 403);
    next();
  };
};

module.exports = { auth, authorize };
