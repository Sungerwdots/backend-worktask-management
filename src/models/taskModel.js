const fs = require('fs');
const path = require('path');

// Görevler JSON dosyasında saklanır
const DATA_FILE = path.join(__dirname, '..', '..', 'data', 'tasks.json');

/**
 * Görev veri modeli:
 * {
 *   id:          number  - otomatik artan benzersiz kimlik
 *   title:       string  - görev başlığı (zorunlu)
 *   description: string  - görev açıklaması
 *   status:      string  - "todo" | "in-progress" | "completed"
 *   priority:    string  - "low" | "medium" | "high"
 *   assignee:    string  - görevin atandığı çalışan
 *   createdAt:   string  - oluşturulma zamanı (ISO)
 *   updatedAt:   string  - son güncelleme zamanı (ISO)
 * }
 */

const readTasks = () => {
  if (!fs.existsSync(DATA_FILE)) return [];
  const content = fs.readFileSync(DATA_FILE, 'utf-8');
  return content.trim() ? JSON.parse(content) : [];
};

const writeTasks = (tasks) => {
  fs.writeFileSync(DATA_FILE, JSON.stringify(tasks, null, 2), 'utf-8');
};

const getAll = () => readTasks();

const getById = (id) => readTasks().find((task) => task.id === id);

const create = (data) => {
  const tasks = readTasks();
  const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
  const now = new Date().toISOString();

  const newTask = {
    id: newId,
    title: data.title,
    description: data.description || '',
    status: data.status || 'todo',
    priority: data.priority || 'medium',
    assignee: data.assignee || null,
    createdAt: now,
    updatedAt: now,
  };

  tasks.push(newTask);
  writeTasks(tasks);
  return newTask;
};

const update = (id, data) => {
  const tasks = readTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;

  // Sadece izin verilen alanlar güncellenir
  const allowedFields = ['title', 'description', 'status', 'priority', 'assignee'];
  allowedFields.forEach((field) => {
    if (data[field] !== undefined) tasks[index][field] = data[field];
  });
  tasks[index].updatedAt = new Date().toISOString();

  writeTasks(tasks);
  return tasks[index];
};

const remove = (id) => {
  const tasks = readTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) return null;

  const [deleted] = tasks.splice(index, 1);
  writeTasks(tasks);
  return deleted;
};

module.exports = { getAll, getById, create, update, remove };
