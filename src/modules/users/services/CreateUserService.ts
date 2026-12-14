import bcrypt from 'bcryptjs';
import { AppError } from '../../../middlewares/errorHandler.js';
import { CreateUserDTO } from '../dtos/UserDTOs.js';
import { IUserRepository } from '../interfaces/IUserRepository.js';
import { SafeUser } from '../models/User.js';

export class CreateUserService {
  constructor(private userRepository: IUserRepository) {}

  async execute({ name, email, password }: CreateUserDTO): Promise<SafeUser> {
    const normalizedEmail = email.toLowerCase().trim();
    const existingUser = await this.userRepository.findByEmail(normalizedEmail);
    if (existingUser) {
      throw new AppError('Email already in use', 409);
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const user = await this.userRepository.create({
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
    });

    const { passwordHash: _ignored, ...safeUser } = user;
    return safeUser;
  }
}
