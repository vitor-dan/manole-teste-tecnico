import { TaskStatus } from './task-status.enum';

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface TaskFilters {
  status?: TaskStatus;
}

export interface Pagination {
  page: number;
  limit: number;
}
