import express from 'express';
import bcrypt from 'bcrypt';
import { users, notes } from '../dataStore.js';
import jwt from 'jsonwebtoken';
import { JWT_SECRET, TOKEN_EXPIRATION } from '../config.js';
import { validateEmail, validatePassword } from '../utils/validation.js';

const authRouter = express.Router();

authRouter.post('/auth/register', async (req, res) => {
  const { email, password } = req.body;

  const emailError = validateEmail(email);
  const passwordError = validatePassword(password);

  if (emailError || passwordError) {
    return res.status(400).json({ msg: emailError ?? passwordError });
  }

  if (users.find((u) => u.email === email))
    return res.status(409).json({ msg: 'user already exists' });

  const hashPass = await bcrypt.hash(password, 10);
  const user = {
    id: users.length + 1,
    email: email,
    passwordHash: hashPass,
    role: 'user',
  };
  users.push(user);
  res.status(201).json({ msg: 'user created' });
});

authRouter.post('/auth/login', async (req, res) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);
  if (!user) return res.status(401).json({ msg: 'no user found' });

  if (!(await bcrypt.compare(password, user.passwordHash)))
    return res.status(401).json({ msg: 'incorrect password' });

  const payload = {
    userId: user.id,
    email: user.email,
    role: user.role,
  };
  const token = jwt.sign(payload, JWT_SECRET, { expiresIn: TOKEN_EXPIRATION });
  return res.status(200).json(token);
});

export { authRouter };