import dotenv from 'dotenv';
dotenv.config();
import type { SignOptions } from 'jsonwebtoken';

export const PORT = Number(process.env.PORT ?? 3030);

export const JWT_SECRET = process.env.JWT_SECRET ?? '';

export const TOKEN_EXPIRATION: NonNullable<SignOptions['expiresIn']> =
  (process.env.TOKEN_EXPIRATION ?? '1h') as NonNullable<SignOptions['expiresIn']>;