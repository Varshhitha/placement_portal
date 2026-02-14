import { Router } from 'express';
import { readJson, writeJson } from '../utils/db.js';
import { v4 as uuidv4 } from 'uuid';

const router = Router();

router.post('/login', (req, res) => {
  const users = readJson('users.json');
  const { email, password } = req.body;
  const user = users.find(u => u.email === email && u.password === password);
  if (!user) {
    return res.status(401).json({ error: 'Invalid email or password' });
  }
  const { password: _, ...userWithoutPassword } = user;
  const token = Buffer.from(JSON.stringify({ id: user.id, email: user.email, role: user.role, name: user.name })).toString('base64');
  res.json({ user: userWithoutPassword, token });
});

router.post('/register', (req, res) => {
  const users = readJson('users.json');
  const { email, password, name, branch, year, cgpa, phone } = req.body;
  if (users.some(u => u.email === email)) {
    return res.status(400).json({ error: 'Email already registered' });
  }
  const newUser = {
    id: `user-${uuidv4().slice(0, 8)}`,
    email,
    password,
    name: name || 'Student',
    role: 'student',
    branch: branch || '',
    year: year || '',
    cgpa: cgpa || '',
    phone: phone || '',
    resumeUrl: null,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  writeJson('users.json', users);
  const { password: __, ...userWithoutPassword } = newUser;
  res.status(201).json({ user: userWithoutPassword });
});

export default router;
