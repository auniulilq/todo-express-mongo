const User = require('../models/User');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const { success, error } = require('../utils/responses');

const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '7d' });
};

exports.register = async (req, res) => {
  const errs = validationResult(req);
  if (!errs.isEmpty()) return error(res, errs.array()[0].msg, 400);

  const { name, email, password } = req.body;
  try {
    const exists = await User.findOne({ email });
    if (exists) return error(res, 'Email already registered', 400);

    const user = await User.create({ name, email, password });
    const token = generateToken(user._id);
    return success(res, { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token }, 'User registered', 201);
  } catch (err) {
    return error(res, err.message);
  }
};

exports.login = async (req, res) => {
  const errs = validationResult(req);
  if (!errs.isEmpty()) return error(res, errs.array()[0].msg, 400);

  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return error(res, 'Invalid credentials', 401);

    const isMatch = await user.matchPassword(password);
    if (!isMatch) return error(res, 'Invalid credentials', 401);

    const token = generateToken(user._id);
    return success(res, { user: { id: user._id, name: user.name, email: user.email, role: user.role }, token }, 'Login success', 200);
  } catch (err) {
    return error(res, err.message);
  }
};
