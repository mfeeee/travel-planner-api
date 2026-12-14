import { SafeUser } from '../models/User.js';

export interface CreateUserDTO {
  name: string;
  email: string;
  password: string;
}

export interface LoginDTO {
  email: string;
  password: string;
}

export interface AuthResponseDTO {
  user: SafeUser;
  token: string;
}
