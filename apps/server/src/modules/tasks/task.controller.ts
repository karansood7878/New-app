import type { Response } from 'express';
import { StatusCodes } from 'http-status-codes';

import type { AuthenticatedRequest } from '../../types/express.js';
import type { CreateTaskInput, UpdateTaskInput } from './task.types.js';
import { taskService } from './task.service.js';

export const taskController = {
  list: (req: AuthenticatedRequest, res: Response): void => {
    const tasks = taskService.listByOwner(req.user!.userId);
    res.status(StatusCodes.OK).json({ items: tasks });
  },

  create: (req: AuthenticatedRequest, res: Response): void => {
    const task = taskService.create(req.user!.userId, req.body as CreateTaskInput);
    res.status(StatusCodes.CREATED).json(task);
  },

  update: (req: AuthenticatedRequest, res: Response): void => {
    const task = taskService.update(req.user!.userId, req.params.id, req.body as UpdateTaskInput);
    res.status(StatusCodes.OK).json(task);
  },

  remove: (req: AuthenticatedRequest, res: Response): void => {
    taskService.remove(req.user!.userId, req.params.id);
    res.status(StatusCodes.NO_CONTENT).send();
  }
};
