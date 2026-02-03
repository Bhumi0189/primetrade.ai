const express = require('express');
const {
  getTasks,
  getTask,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');
const { protect } = require('../middleware/auth');
const { taskValidation, validate } = require('../middleware/validation');

const router = express.Router();

router
  .route('/')
  .get(protect, getTasks)
  .post(protect, validate(taskValidation), createTask);

router
  .route('/:id')
  .get(protect, getTask)
  .put(protect, validate(taskValidation), updateTask)
  .delete(protect, deleteTask);

module.exports = router;
