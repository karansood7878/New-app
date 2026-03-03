import type { Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';

import { authService } from './auth.service.js';
import type { LoginInput, RegisterInput } from './auth.types.js';

export const authController = {
  register: async (req: Request, res: Response): Promise<void> => {
    const result = await authService.register(req.body as RegisterInput);
    res.status(StatusCodes.CREATED).json(result);
  },

  login: async (req: Request, res: Response): Promise<void> => {
    const result = await authService.login(req.body as LoginInput);
    res.status(StatusCodes.OK).json(result);
  }
};
