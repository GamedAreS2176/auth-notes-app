import type { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../config.js';

type JwtPayload = {
  userId: number;
  email: string;
  role: string;
};

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authorization = req.headers.authorization;

  if (!authorization || !authorization.startsWith('Bearer '))
    return res.status(401).json({ msg: 'Missing or malformed Authorization header' });

  const token = authorization.slice(7);

  try {
    const decoded = jwt.verify(token, JWT_SECRET) as JwtPayload;
    (req as Request & { user?: JwtPayload }).user = decoded;
    return next();
  } catch {
    return res.status(401).json({ msg: 'Invalid or expired token' });
  }
}