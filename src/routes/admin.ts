import express from 'express';
import { users } from '../dataStore.js';
import { authMiddleware } from '../middleware/auth.js';
import { requireRole } from '../middleware/roles.js';

const adminRouter = express.Router();

adminRouter.get('/admin/users', authMiddleware, requireRole('admin'), (req, res) => {
  const safeUsers = users.map(({ passwordHash, ...rest }) => rest);
  return res.status(200).json(safeUsers);
});

export { adminRouter };

