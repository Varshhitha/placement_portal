import { Router } from 'express';
import { readJson, writeJson } from '../utils/db.js';
import { v4 as uuidv4 } from 'uuid';
import { authMiddleware, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', authMiddleware, (req, res) => {
  const notifications = readJson('notifications.json');
  let list = req.user.role === 'admin'
    ? notifications
    : notifications.filter(n => n.userId === req.user.id);
  list = list.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(list);
});

router.patch('/:id/read', authMiddleware, (req, res) => {
  const notifications = readJson('notifications.json');
  const notif = notifications.find(n => n.id === req.params.id);
  if (!notif || (req.user.role === 'student' && notif.userId !== req.user.id)) {
    return res.status(404).json({ error: 'Not found' });
  }
  notif.read = true;
  writeJson('notifications.json', notifications);
  res.json(notif);
});

router.post('/', authMiddleware, requireAdmin, (req, res) => {
  const notifications = readJson('notifications.json');
  const { userId, title, message, type } = req.body;
  const newNotif = {
    id: `notif-${uuidv4().slice(0, 8)}`,
    userId,
    title,
    message,
    type: type || 'info',
    read: false,
    createdAt: new Date().toISOString(),
    meta: req.body.meta || {},
  };
  notifications.push(newNotif);
  writeJson('notifications.json', notifications);
  res.status(201).json(newNotif);
});

export default router;
