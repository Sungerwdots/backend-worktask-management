const express = require('express');
const logger = require('./middleware/logger');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

// Gövdedeki JSON verisini okuyabilmek için
app.use(express.json());

// Tüm istekleri kayıt altına alan Logger middleware'i
app.use(logger);

// Ana endpoint
app.get('/', (req, res) => {
  res.json({ message: 'TaskFlow API çalışıyor', endpoints: '/tasks' });
});

// Görev rotaları
app.use('/tasks', taskRoutes);

// Tanımsız rotalar için 404
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Endpoint bulunamadı' });
});

module.exports = app;
