import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { AppError } from './errorHandler.js';

declare global {
  namespace Express {
    interface Request {
      user?: {
        id: string;
      };
    }
  }
}

interface JwtPayload {
  sub?: string;
}

export function ensureAuthenticated(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new AppError('JWT token is missing', 401);
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    throw new AppError('JWT token is missing', 401);
  }

  try {
    const decoded = jwt.verify(token, env.JWT_SECRET) as JwtPayload;

    if (!decoded.sub) {
      throw new AppError('Invalid JWT token', 401);
    }

    req.user = { id: decoded.sub };
    next();
  } catch (e) {
    if (e instanceof AppError) {
      throw e;
    }
    throw new AppError('Invalid JWT token', 401);
  }
}
