import type { NextFunction, Request, Response } from 'express';
import { StatusCodes } from 'http-status-codes';
import type { ZodTypeAny } from 'zod';

import { AppError } from '../utils/appError.js';

export const validateRequest =
  (schema: ZodTypeAny) => (req: Request, _res: Response, next: NextFunction): void => {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      throw new AppError(parsed.error.errors[0]?.message ?? 'Invalid request data', StatusCodes.BAD_REQUEST);
    }

    req.body = parsed.data;
    next();
  };
