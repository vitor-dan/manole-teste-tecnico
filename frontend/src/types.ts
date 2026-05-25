export type TaskStatus = 'pendente' | 'em andamento' | 'concluída'

export const TASK_STATUSES: TaskStatus[] = [
  'pendente',
  'em andamento',
  'concluída',
]

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  createdAt: string
}

export interface TaskListResponse {
  data: Task[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface CreateTaskInput {
  title: string
  description?: string
}

export interface UpdateTaskInput {
  title?: string
  description?: string
  status?: TaskStatus
}

export interface ListTasksParams {
  status?: TaskStatus
  page?: number
  limit?: number
}
