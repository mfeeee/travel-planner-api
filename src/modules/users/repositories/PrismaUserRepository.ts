import { prisma } from '../../../database/prisma.js';
import { CreateUserRecord, IUserRepository } from '../interfaces/IUserRepository.js';
import { User } from '../models/User.js';

export class PrismaUserRepository implements IUserRepository {
  async create(data: CreateUserRecord): Promise<User> {
    return prisma.user.create({ data });
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { email: email.toLowerCase().trim() } });
  }

  async findById(id: string): Promise<User | null> {
    return prisma.user.findUnique({ where: { id } });
  }
}
