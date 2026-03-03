import { StatusCodes } from 'http-status-codes';

import { AppError } from '../../utils/appError.js';
import type { CreateTaskInput, TaskRecord, UpdateTaskInput } from './task.types.js';

const tasks: TaskRecord[] = [];

export const taskService = {
  listByOwner: (ownerId: string): TaskRecord[] => {
    return tasks.filter((task) => task.ownerId === ownerId);
  },

  create: (ownerId: string, input: CreateTaskInput): TaskRecord => {
    const now = new Date().toISOString();
    const task: TaskRecord = {
      id: crypto.randomUUID(),
      ownerId,
      title: input.title,
      description: input.description,
      completed: false,
      createdAt: now,
      updatedAt: now
    };

    tasks.push(task);
    return task;
  },

  update: (ownerId: string, taskId: string, input: UpdateTaskInput): TaskRecord => {
    const task = tasks.find((item) => item.id === taskId && item.ownerId === ownerId);
    if (!task) {
      throw new AppError('Task not found', StatusCodes.NOT_FOUND);
    }

    if (input.title !== undefined) {
      task.title = input.title;
    }
    if (input.description !== undefined) {
      task.description = input.description;
    }
    if (input.completed !== undefined) {
      task.completed = input.completed;
    }

    task.updatedAt = new Date().toISOString();
    return task;
  },

  remove: (ownerId: string, taskId: string): void => {
    const index = tasks.findIndex((item) => item.id === taskId && item.ownerId === ownerId);
    if (index < 0) {
      throw new AppError('Task not found', StatusCodes.NOT_FOUND);
    }

    tasks.splice(index, 1);
  }
};
