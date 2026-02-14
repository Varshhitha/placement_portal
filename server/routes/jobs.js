import { Router } from 'express';
import { readJson, writeJson } from '../utils/db.js';
import { v4 as uuidv4 } from 'uuid';
import { authMiddleware, requireAdmin } from '../middleware/auth.js';

const router = Router();

router.get('/', (req, res) => {
  const jobs = readJson('jobs.json');
  const { search, location, minPackage } = req.query;
  let filtered = [...jobs].filter(j => j.status === 'active');
  if (search) {
    const s = search.toLowerCase();
    filtered = filtered.filter(j =>
      j.companyName.toLowerCase().includes(s) ||
      j.title.toLowerCase().includes(s) ||
      j.description.toLowerCase().includes(s)
    );
  }
  if (location) {
    filtered = filtered.filter(j => j.location.toLowerCase().includes(location.toLowerCase()));
  }
  res.json(filtered);
});

router.get('/:id', (req, res) => {
  const jobs = readJson('jobs.json');
  const job = jobs.find(j => j.id === req.params.id);
  if (!job) return res.status(404).json({ error: 'Job not found' });
  res.json(job);
});

router.post('/', authMiddleware, requireAdmin, (req, res) => {
  const jobs = readJson('jobs.json');
  const body = req.body;
  const newJob = {
    id: `job-${uuidv4().slice(0, 8)}`,
    companyName: body.companyName,
    title: body.title,
    description: body.description,
    location: body.location || 'N/A',
    package: body.package || 'N/A',
    deadline: body.deadline,
    eligibility: body.eligibility || { minCgpa: 0, branches: [] },
    postedBy: req.user.email,
    postedAt: new Date().toISOString(),
    status: 'active',
  };
  jobs.push(newJob);
  writeJson('jobs.json', jobs);
  res.status(201).json(newJob);
});

router.put('/:id', authMiddleware, requireAdmin, (req, res) => {
  const jobs = readJson('jobs.json');
  const idx = jobs.findIndex(j => j.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Job not found' });
  jobs[idx] = { ...jobs[idx], ...req.body };
  writeJson('jobs.json', jobs);
  res.json(jobs[idx]);
});

router.delete('/:id', authMiddleware, requireAdmin, (req, res) => {
  const jobs = readJson('jobs.json');
  const idx = jobs.findIndex(j => j.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Job not found' });
  jobs[idx].status = 'closed';
  writeJson('jobs.json', jobs);
  res.json({ message: 'Job closed' });
});

export default router;
