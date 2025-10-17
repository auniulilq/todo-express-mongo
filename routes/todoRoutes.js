// routes/todos.js
const express = require('express');
const router = express.Router();
const {
  createTodo, getTodos, getTodo, updateTodo, deleteTodo, deleteAllTodos
} = require('../controllers/todoController');
const { auth } = require('../middlewares/auth');
const { body } = require('express-validator');

router.use(auth);

router.post('/', [
  body('title').notEmpty().withMessage('Title required')
], createTodo);

router.get('/', getTodos);
router.get('/:id', getTodo);
router.put('/:id', updateTodo);
router.delete('/:id', deleteTodo);
router.delete('/', deleteAllTodos); 

module.exports = router;
