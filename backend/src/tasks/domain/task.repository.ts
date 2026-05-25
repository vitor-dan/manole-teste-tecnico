import { Task } from './task.entity';
import { Pagination, PaginatedResult, TaskFilters } from './task.repository.types';

export type { Pagination, PaginatedResult, TaskFilters } from './task.repository.types';

export abstract class TaskRepository {
  abstract create(task: Omit<Task, 'id' | 'createdAt'>): Promise<Task>;
  abstract findAll(filters: TaskFilters, pagination: Pagination): Promise<PaginatedResult<Task>>;
  abstract findById(id: string): Promise<Task | null>;
  abstract update(id: string, data: Partial<Pick<Task, 'title' | 'description' | 'status'>>): Promise<Task | null>;
  abstract delete(id: string): Promise<boolean>;
}
