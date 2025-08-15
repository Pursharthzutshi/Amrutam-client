import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env';
export interface JWTPayload { sub: string; role: 'USER'|'DOCTOR'|'ADMIN'; }
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = (req.headers.authorization || '').replace('Bearer ', '');
  if (!token) return res.status(401).json({ error: 'unauthorized' });
  try {
    const payload = jwt.verify(token, env.JWT_SECRET) as JWTPayload;
    (req as any).user = payload;
    next();
  } catch {
    return res.status(401).json({ error: 'invalid_token' });
  }
}
export function requireRole(...roles: JWTPayload['role'][]) {
  return (req: any, res: any, next: any) => roles.includes(req.user?.role) ? next() : res.status(403).json({ error: 'forbidden' });
}
