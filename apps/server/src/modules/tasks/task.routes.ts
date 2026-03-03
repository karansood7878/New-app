import { Router } from 'express';

import { authMiddleware } from '../../middleware/auth.js';
import { validateRequest } from '../../middleware/validate.js';
import { asyncHandler } from '../../utils/asyncHandler.js';
import { taskController } from './task.controller.js';
import { createTaskSchema, updateTaskSchema } from './task.types.js';

const taskRouter = Router();

taskRouter.use(authMiddleware);

taskRouter.get('/', asyncHandler(async (req, res) => taskController.list(req, res)));
taskRouter.post('/', validateRequest(createTaskSchema), asyncHandler(async (req, res) => taskController.create(req, res)));
taskRouter.patch('/:id', validateRequest(updateTaskSchema), asyncHandler(async (req, res) => taskController.update(req, res)));
taskRouter.delete('/:id', asyncHandler(async (req, res) => taskController.remove(req, res)));

export { taskRouter };
