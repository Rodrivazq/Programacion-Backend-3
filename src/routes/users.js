import { Router } from 'express';
import { db, genId } from '../stores.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ status: 'success', payload: db.users });
});

router.post('/', (req, res) => {
  const { name, email } = req.body || {};
  if (!name || !email) return res.status(400).json({ error: 'name y email son requeridos' });
  const exists = db.users.find(u => u.email === email);
  if (exists) return res.status(409).json({ error: 'Email ya registrado' });
  const user = { id: genId(), name, email };
  db.users.push(user);
  res.status(201).json({ status: 'created', payload: user });
});

router.get('/:id', (req, res) => {
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  res.json({ status: 'success', payload: user });
});

router.put('/:id', (req, res) => {
  const user = db.users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  const { name, email } = req.body || {};
  if (email && db.users.some(u => u.email === email && u.id !== user.id)) {
    return res.status(409).json({ error: 'Email ya usado' });
  }
  if (name) user.name = name;
  if (email) user.email = email;
  res.json({ status: 'updated', payload: user });
});

router.delete('/:id', (req, res) => {
  const idx = db.users.findIndex(u => u.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Usuario no encontrado' });
  const [deleted] = db.users.splice(idx, 1);
  res.json({ status: 'deleted', payload: deleted });
});

export default router;
