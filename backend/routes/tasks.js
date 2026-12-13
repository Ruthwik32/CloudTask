const express = require('express');
const {
  createTask,
  getTasks,
  getTaskById,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

// GET    /api/tasks               - list all tasks
// GET    /api/tasks/:id           - get one task
// POST   /api/tasks               - create a task
// PUT    /api/tasks/:id           - update a task
// DELETE /api/tasks/:id           - delete a task

router.get('/', getTasks);
router.get('/:id', getTaskById);
router.post('/', createTask);
router.put('/:id', updateTask);
router.delete('/:id', deleteTask);

module.exports = router;
