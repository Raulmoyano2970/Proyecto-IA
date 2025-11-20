// routes/tasks.js
const express = require('express');
const { v4: uuidv4 } = require('uuid');
const router = express.Router();

// Lista en memoria
const tasks = [];

/* ---------------- Helpers / Validaciones ---------------- */

// Buscar índice por id
function findIndexById(id) {
  return tasks.findIndex(t => t.id === id);
}

// Validación básica del body para crear/actualizar
function validateTaskPayload(payload) {
  const errors = [];
  if (!payload || typeof payload !== 'object') {
    errors.push('Payload debe ser un objeto JSON.');
    return errors;
  }
  if ('title' in payload && typeof payload.title !== 'string') errors.push('title debe ser texto.');
  if ('description' in payload && typeof payload.description !== 'string') errors.push('description debe ser texto.');
  if ('completed' in payload && typeof payload.completed !== 'boolean') errors.push('completed debe ser booleano.');
  return errors;
}

/* ---------------- Endpoints ---------------- */

// POST /tasks - crear
router.post('/', (req, res) => {
  const payload = req.body;
  const errors = validateTaskPayload(payload);

  // title es requerido al crear
  if (!payload || !payload.title) {
    errors.push('title es requerido');
  }

  if (errors.length) return res.status(400).json({ errors });

  const newTask = {
    id: uuidv4(),
    title: payload.title,
    description: payload.description || '',
    completed: !!payload.completed
  };

  tasks.push(newTask);
  res.status(201).json(newTask);
});

// GET /tasks - todas
router.get('/', (req, res) => {
  res.json(tasks);
});

// GET /tasks/:id - una
router.get('/:id', (req, res) => {
  const idx = findIndexById(req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tarea no encontrada' });
  res.json(tasks[idx]);
});

// PUT /tasks/:id - actualizar (parcial)
router.put('/:id', (req, res) => {
  const idx = findIndexById(req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tarea no encontrada' });

  const payload = req.body;
  const errors = validateTaskPayload(payload);
  if (errors.length) return res.status(400).json({ errors });

  if ('title' in payload) tasks[idx].title = payload.title;
  if ('description' in payload) tasks[idx].description = payload.description;
  if ('completed' in payload) tasks[idx].completed = !!payload.completed;

  res.json(tasks[idx]);
});

// DELETE /tasks/:id - eliminar
router.delete('/:id', (req, res) => {
  const idx = findIndexById(req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Tarea no encontrada' });

  const deleted = tasks.splice(idx, 1)[0];
  res.json({ deleted });
});

module.exports = router;
