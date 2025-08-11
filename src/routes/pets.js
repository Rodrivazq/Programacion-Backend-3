import { Router } from 'express';
import { db, genId } from '../stores.js';

const router = Router();

router.get('/', (_req, res) => {
  res.json({ status: 'success', payload: db.pets });
});

router.post('/', (req, res) => {
  const { name, species } = req.body || {};
  if (!name || !species) return res.status(400).json({ error: 'name y species son requeridos' });
  const pet = { id: genId(), name, species, adopted: false };
  db.pets.push(pet);
  res.status(201).json({ status: 'created', payload: pet });
});

router.get('/:id', (req, res) => {
  const pet = db.pets.find(p => p.id === req.params.id);
  if (!pet) return res.status(404).json({ error: 'Mascota no encontrada' });
  res.json({ status: 'success', payload: pet });
});

router.put('/:id', (req, res) => {
  const pet = db.pets.find(p => p.id === req.params.id);
  if (!pet) return res.status(404).json({ error: 'Mascota no encontrada' });
  const { name, species, adopted } = req.body || {};
  if (name) pet.name = name;
  if (species) pet.species = species;
  if (typeof adopted === 'boolean') pet.adopted = adopted;
  res.json({ status: 'updated', payload: pet });
});

router.delete('/:id', (req, res) => {
  const idx = db.pets.findIndex(p => p.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Mascota no encontrada' });
  const [deleted] = db.pets.splice(idx, 1);
  res.json({ status: 'deleted', payload: deleted });
});

export default router;
