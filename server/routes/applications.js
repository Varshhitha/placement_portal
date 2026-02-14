import { Router } from 'express';
import { readJson, writeJson } from '../utils/db.js';
import { v4 as uuidv4 } from 'uuid';
import { authMiddleware, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', authMiddleware, (req, res) => {
  const applications = readJson('applications.json');
  const jobs = readJson('jobs.json');
  const users = readJson('users.json');
  let list = applications;
  if (req.user.role === 'student') {
    list = applications.filter(a => a.userId === req.user.id);
  }
  const withJob = list.map(a => {
    const job = jobs.find(j => j.id === a.jobId);
    const user = users.find(u => u.id === a.userId);
    const out = { ...a, job };
    if (req.user.role === 'admin' && user) {
      out.userName = user.name;
      out.userEmail = user.email;
    }
    return out;
  });
  res.json(withJob);
});

router.post('/', authMiddleware, (req, res) => {
  if (req.user.role !== 'student') {
    return res.status(403).json({ error: 'Only students can apply' });
  }
  const applications = readJson('applications.json');
  const { jobId } = req.body;
  if (applications.some(a => a.userId === req.user.id && a.jobId === jobId)) {
    return res.status(400).json({ error: 'Already applied' });
  }
  const newApp = {
    id: `app-${uuidv4().slice(0, 8)}`,
    userId: req.user.id,
    jobId,
    status: 'applied',
    appliedAt: new Date().toISOString(),
    notes: null,
  };
  applications.push(newApp);
  writeJson('applications.json', applications);
  res.status(201).json(newApp);
});

router.patch('/:id/status', authMiddleware, requireAdmin, (req, res) => {
  const applications = readJson('applications.json');
  const app = applications.find(a => a.id === req.params.id);
  if (!app) return res.status(404).json({ error: 'Application not found' });
  const { status } = req.body;
  app.status = status;
  writeJson('applications.json', applications);
  res.json(app);
});

export default router;
