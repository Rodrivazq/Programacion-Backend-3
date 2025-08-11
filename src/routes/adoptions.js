import { Router } from 'express';
import { db, genId } from '../stores.js';

const router = Router();

// Lista de adopciones
router.get('/', (_req, res) => {
  res.json({ status: 'success', payload: db.adoptions });
});

// Crear adopción
router.post('/', (req, res) => {
  const { userId, petId } = req.body || {};
  if (!userId || !petId) return res.status(400).json({ error: 'userId y petId son requeridos' });
  const user = db.users.find(u => u.id === userId);
  const pet = db.pets.find(p => p.id === petId);
  if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
  if (!pet) return res.status(404).json({ error: 'Mascota no encontrada' });
  if (pet.adopted) return res.status(409).json({ error: 'Mascota ya adoptada' });

  const adoption = { id: genId(), userId, petId, date: new Date().toISOString() };
  db.adoptions.push(adoption);
  pet.adopted = true;
  res.status(201).json({ status: 'created', payload: adoption });
});

// Obtener una adopción
router.get('/:id', (req, res) => {
  const adoption = db.adoptions.find(a => a.id === req.params.id);
  if (!adoption) return res.status(404).json({ error: 'Adopción no encontrada' });
  res.json({ status: 'success', payload: adoption });
});

export default router;
