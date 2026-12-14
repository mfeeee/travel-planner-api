import { User } from '../models/User.js';

export interface CreateUserRecord {
  name: string;
  email: string;
  passwordHash: string;
}

export interface IUserRepository {
  create(data: CreateUserRecord): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
}
