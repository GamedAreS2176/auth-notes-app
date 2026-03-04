import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import bcrypt from 'bcrypt';
import { users } from './dataStore.js';
import { authRouter } from './routes/auth.js';
import { notesRouter } from './routes/notes.js';
import { adminRouter } from './routes/admin.js';
import { authMiddleware } from './middleware/auth.js';
import { errorHandler } from './middleware/error.js';
import { PORT } from './config.js';

const app = express();

app.use(express.json());

async function seedAdmin() {
  const email = 'admin@example.com';

  if (users.find((u) => u.email === email)) return;

  const passwordHash = await bcrypt.hash('admin123', 10);
  users.push({
    id: 1,
    email,
    passwordHash,
    role: 'admin',
  });
}
seedAdmin().catch(console.error);

app.use(authRouter);

app.use(authMiddleware, notesRouter);
app.use(adminRouter);

app.get('/check', authMiddleware, (req, res) => {
  return res.json({ msg: 'it works' });
});

app.use(errorHandler);

app.listen(PORT, () => console.log(`hello from server on ${PORT}`));