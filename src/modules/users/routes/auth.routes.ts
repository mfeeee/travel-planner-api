import { Router } from 'express';
import { ensureAuthenticated } from '../../../middlewares/ensureAuthenticated.js';
import { AuthController } from '../controllers/AuthController.js';
import { PrismaUserRepository } from '../repositories/PrismaUserRepository.js';
import { AuthenticateUserService } from '../services/AuthenticateUserService.js';
import { CreateUserService } from '../services/CreateUserService.js';
import { GetUserProfileService } from '../services/GetUserProfileService.js';

const authRoutes = Router();

const userRepository = new PrismaUserRepository();
const authController = new AuthController(
  new CreateUserService(userRepository),
  new AuthenticateUserService(userRepository),
  new GetUserProfileService(userRepository),
);

authRoutes.post('/auth/register', authController.register);
authRoutes.post('/auth/login', authController.login);
authRoutes.get('/auth/me', ensureAuthenticated, authController.me);

export { authRoutes };
