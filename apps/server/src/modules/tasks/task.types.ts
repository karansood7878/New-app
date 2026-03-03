import { z } from 'zod';

export const createTaskSchema = z.object({
  title: z.string().trim().min(3).max(150),
  description: z.string().trim().min(5).max(1000).optional()
});

export const updateTaskSchema = z.object({
  title: z.string().trim().min(3).max(150).optional(),
  description: z.string().trim().min(5).max(1000).optional(),
  completed: z.boolean().optional()
});

export interface TaskRecord {
  id: string;
  ownerId: string;
  title: string;
  description?: string;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;
