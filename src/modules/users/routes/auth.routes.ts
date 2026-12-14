import { Router } from 'express';
import { ensureAuthenticated } from '../../../middlewares/ensureAuthenticated.js';
import { AuthController } from '../controllers/AuthController.js';
import { PrismaUserRepository } from '../repositories/PrismaUserRepository.js';
import { AuthenticateUserService } from '../services/AuthenticateUserService.js';
import { CreateUserService } from '../services/CreateUserService.js';
import { GetUserProfileService } from '../services/GetUserProfileService.js';
import rateLimit from 'express-rate-limit';

const authRoutes = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    status: 'error',
    message: 'Too many requests from this IP, please try again after 15 minutes',
  },
});

const userRepository = new PrismaUserRepository();
const authController = new AuthController(
  new CreateUserService(userRepository),
  new AuthenticateUserService(userRepository),
  new GetUserProfileService(userRepository),
);

authRoutes.post('/auth/register', authLimiter, authController.register);
authRoutes.post('/auth/login', authLimiter, authController.login);
authRoutes.get('/auth/me', ensureAuthenticated, authController.me);

export { authRoutes };
