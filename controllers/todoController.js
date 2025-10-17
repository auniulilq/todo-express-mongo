const Todo = require('../models/Todo');
const { validationResult } = require('express-validator');
const { success, error } = require('../utils/responses');

exports.createTodo = async (req, res) => {
  const errs = validationResult(req);
  if (!errs.isEmpty()) return error(res, errs.array()[0].msg, 400);
  try {
    const todo = await Todo.create({ ...req.body, user: req.user._id });
    return success(res, todo, 'Todo created', 201);
  } catch (err) {
    return error(res, err.message);
  }
};

exports.getTodos = async (req, res) => {
  try {
    let todos;
    if (req.user.role === 'admin') {
      todos = await Todo.find().populate('user', 'name email');
    } else {
      todos = await Todo.find({ user: req.user._id });
    }
    return success(res, todos, 'Todos retrieved', 200);
  } catch (err) {
    return error(res, err.message);
  }
};

exports.getTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id).populate('user','name email');
    if (!todo) return error(res, 'Todo not found', 404);

    if (todo.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return error(res, 'Forbidden', 403);
    return success(res, todo, 'Todo retrieved', 200);
  } catch (err) {
    return error(res, err.message);
  }
};

exports.updateTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return error(res, 'Todo not found', 404);
    if (todo.user.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return error(res, 'Forbidden', 403);

    Object.assign(todo, req.body);
    await todo.save();
    return success(res, todo, 'Todo updated', 200);
  } catch (err) {
    return error(res, err.message);
  }
};

exports.deleteTodo = async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return error(res, 'Todo not found', 404);
    if (todo.user.toString() !== req.user._id.toString() && req.user.role !== 'admin')
      return error(res, 'Forbidden', 403);

    await todo.remove();
    return success(res, {}, 'Todo deleted', 200);
  } catch (err) {
    return error(res, err.message);
  }
};

exports.deleteAllTodos = async (req, res) => {
  try {

    if (req.user.role !== 'admin') return error(res, 'Forbidden', 403);
    await Todo.deleteMany({});
    return success(res, {}, 'All todos deleted', 200);
  } catch (err) {
    return error(res, err.message);
  }
};
