import { AppError } from '../../../middlewares/errorHandler.js';
import { IUserRepository } from '../interfaces/IUserRepository.js';
import { SafeUser } from '../models/User.js';

export class GetUserProfileService {
  constructor(private userRepository: IUserRepository) {}

  async execute(userId: string): Promise<SafeUser> {
    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    const { passwordHash: _ignored, ...safeUser } = user;
    return safeUser;
  }
}
