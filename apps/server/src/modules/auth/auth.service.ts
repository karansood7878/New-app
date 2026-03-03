import bcrypt from 'bcryptjs';
import { StatusCodes } from 'http-status-codes';
import jwt from 'jsonwebtoken';

import { env } from '../../config/env.js';
import { AppError } from '../../utils/appError.js';
import type { LoginInput, RegisterInput, UserRecord } from './auth.types.js';

const users: UserRecord[] = [];

const createToken = (user: UserRecord): string => {
  return jwt.sign({ userId: user.id, email: user.email }, env.JWT_SECRET, { expiresIn: '1h' });
};

export const authService = {
  register: async (input: RegisterInput): Promise<{ token: string; user: Omit<UserRecord, 'passwordHash'> }> => {
    const email = input.email.toLowerCase();
    const existingUser = users.find((user) => user.email === email);
    if (existingUser) {
      throw new AppError('Email already exists', StatusCodes.CONFLICT);
    }

    const passwordHash = await bcrypt.hash(input.password, 10);
    const createdUser: UserRecord = {
      id: crypto.randomUUID(),
      name: input.name,
      email,
      passwordHash
    };

    users.push(createdUser);
    const { passwordHash: _, ...safeUser } = createdUser;

    return {
      token: createToken(createdUser),
      user: safeUser
    };
  },

  login: async (input: LoginInput): Promise<{ token: string; user: Omit<UserRecord, 'passwordHash'> }> => {
    const email = input.email.toLowerCase();
    const user = users.find((candidate) => candidate.email === email);

    if (!user) {
      throw new AppError('Invalid credentials', StatusCodes.UNAUTHORIZED);
    }

    const isPasswordValid = await bcrypt.compare(input.password, user.passwordHash);
    if (!isPasswordValid) {
      throw new AppError('Invalid credentials', StatusCodes.UNAUTHORIZED);
    }

    const { passwordHash: _, ...safeUser } = user;

    return {
      token: createToken(user),
      user: safeUser
    };
  }
};
