import { Request, Response, NextFunction } from 'express';
import { z } from 'zod';
import { AppError } from '../../../middlewares/errorHandler.js';
import { AuthenticateUserService } from '../services/AuthenticateUserService.js';
import { GetUserProfileService } from '../services/GetUserProfileService.js';
import { CreateUserService } from '../services/CreateUserService.js';

const createUserSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  password: z
    .string()
    .min(8, 'Password must have at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number'),
});

const loginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
});

export class AuthController {
  constructor(
    private createUserService: CreateUserService,
    private authenticateUserService: AuthenticateUserService,
    private getUserProfileService: GetUserProfileService,
  ) {}

  register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = createUserSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new AppError(parsed.error.issues.map((i) => i.message).join(', '), 400);
      }

      const user = await this.createUserService.execute(parsed.data);
      res.status(201).json(user);
    } catch (e) {
      next(e);
    }
  };

  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        throw new AppError(parsed.error.issues.map((i) => i.message).join(', '), 400);
      }

      const result = await this.authenticateUserService.execute(parsed.data);
      res.status(200).json(result);
    } catch (e) {
      next(e);
    }
  };

  me = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const user = await this.getUserProfileService.execute(req.user!.id);
      res.status(200).json(user);
    } catch (e) {
      next(e);
    }
  };
}
