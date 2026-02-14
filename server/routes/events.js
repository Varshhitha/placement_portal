import { Router } from 'express';
import { readJson, writeJson } from '../utils/db.js';
import { v4 as uuidv4 } from 'uuid';
import { authMiddleware, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', (req, res) => {
  const events = readJson('events.json');
  res.json(events.filter(e => e.status === 'upcoming'));
});

router.post('/', authMiddleware, requireAdmin, (req, res) => {
  const events = readJson('events.json');
  const body = req.body;
  const newEvent = {
    id: `evt-${uuidv4().slice(0, 8)}`,
    title: body.title,
    date: body.date,
    time: body.time || '',
    venue: body.venue || '',
    description: body.description || '',
    companyId: body.companyId || null,
    status: 'upcoming',
  };
  events.push(newEvent);
  writeJson('events.json', events);
  res.status(201).json(newEvent);
});

export default router;
