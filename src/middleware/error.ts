import type { Request, Response, NextFunction } from 'express';

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) {
  console.error(err);

  const status = (err as { status?: number }).status ?? 500;
  const message = (err as { message?: string }).message ?? 'Internal server error';

  return res.status(status).json({ msg: message });
}

