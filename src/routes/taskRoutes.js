const express = require('express');
const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require('../controllers/taskController');

const router = express.Router();

router.get('/', getAllTasks);       // Görev listeleme
router.get('/:id', getTaskById);    // Görev detayı
router.post('/', createTask);       // Görev ekleme
router.put('/:id', updateTask);     // Görev güncelleme
router.delete('/:id', deleteTask);  // Görev silme

module.exports = router;
