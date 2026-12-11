const Task = require('../models/taskModel');

// GET /tasks - Tüm görevleri listele
const getAllTasks = (req, res) => {
  const tasks = Task.getAll();
  res.status(200).json({ success: true, count: tasks.length, data: tasks });
};

// GET /tasks/:id - Görev detayı
const getTaskById = (req, res) => {
  const task = Task.getById(Number(req.params.id));
  if (!task) {
    return res.status(404).json({ success: false, message: 'Görev bulunamadı' });
  }
  res.status(200).json({ success: true, data: task });
};

// POST /tasks - Yeni görev ekle
const createTask = (req, res) => {
  if (!req.body || !req.body.title) {
    return res.status(400).json({ success: false, message: 'title alanı zorunludur' });
  }
  const task = Task.create(req.body);
  res.status(201).json({ success: true, message: 'Görev oluşturuldu', data: task });
};

// PUT /tasks/:id - Görev güncelle
const updateTask = (req, res) => {
  const task = Task.update(Number(req.params.id), req.body || {});
  if (!task) {
    return res.status(404).json({ success: false, message: 'Görev bulunamadı' });
  }
  res.status(200).json({ success: true, message: 'Görev güncellendi', data: task });
};

// DELETE /tasks/:id - Görev sil
const deleteTask = (req, res) => {
  const task = Task.remove(Number(req.params.id));
  if (!task) {
    return res.status(404).json({ success: false, message: 'Görev bulunamadı' });
  }
  res.status(200).json({ success: true, message: 'Görev silindi', data: task });
};

module.exports = { getAllTasks, getTaskById, createTask, updateTask, deleteTask };
