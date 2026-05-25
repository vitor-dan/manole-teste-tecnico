import axios from 'axios'
import type {
  CreateTaskInput,
  ListTasksParams,
  Task,
  TaskListResponse,
  UpdateTaskInput,
} from '../types'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3000',
})

export async function listTasks(
  params: ListTasksParams = {},
): Promise<TaskListResponse> {
  const { data } = await api.get<TaskListResponse>('/tasks', { params })
  return data
}

export async function getTask(id: string): Promise<Task> {
  const { data } = await api.get<Task>(`/tasks/${id}`)
  return data
}

export async function createTask(input: CreateTaskInput): Promise<Task> {
  const { data } = await api.post<Task>('/tasks', input)
  return data
}

export async function updateTask(
  id: string,
  input: UpdateTaskInput,
): Promise<Task> {
  const { data } = await api.put<Task>(`/tasks/${id}`, input)
  return data
}

export async function deleteTask(id: string): Promise<void> {
  await api.delete(`/tasks/${id}`)
}
