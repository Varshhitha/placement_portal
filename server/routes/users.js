import { Router } from 'express';
import { readJson, writeJson } from '../utils/db.js';
import { authMiddleware } from '../middleware/auth.js';

const router = Router();

router.get('/me', authMiddleware, (req, res) => {
  const users = readJson('users.json');
  const user = users.find(u => u.id === req.user.id);
  if (!user) return res.status(404).json({ error: 'User not found' });
  const { password: _, ...safe } = user;
  res.json(safe);
});

router.put('/me', authMiddleware, (req, res) => {
  const users = readJson('users.json');
  const idx = users.findIndex(u => u.id === req.user.id);
  if (idx === -1) return res.status(404).json({ error: 'User not found' });
  const { name, branch, year, cgpa, phone } = req.body;
  if (name !== undefined) users[idx].name = name;
  if (branch !== undefined) users[idx].branch = branch;
  if (year !== undefined) users[idx].year = year;
  if (cgpa !== undefined) users[idx].cgpa = cgpa;
  if (phone !== undefined) users[idx].phone = phone;
  writeJson('users.json', users);
  const { password: _, ...safe } = users[idx];
  res.json(safe);
});

router.get('/list', authMiddleware, (req, res) => {
  const users = readJson('users.json');
  const list = users.filter(u => u.role === 'student').map(({ password, ...u }) => u);
  res.json(list);
});

export default router;
