import { useCallback, useEffect, useState } from 'react'
import axios from 'axios'
import { Box, Container, Heading, Stack, Text } from '@chakra-ui/react'
import {
  createTask,
  deleteTask,
  listTasks,
  updateTask,
} from './api/tasks'
import type {
  CreateTaskInput,
  Task,
  TaskStatus,
  UpdateTaskInput,
} from './types'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { FilterBar } from './components/FilterBar'
import { Pagination } from './components/Pagination'

const LIMIT = 10

function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as
      | { message?: string | string[] }
      | undefined
    const msg = data?.message
    if (Array.isArray(msg)) return msg.join(', ')
    if (typeof msg === 'string') return msg
    return err.message
  }
  return err instanceof Error ? err.message : 'Erro desconhecido'
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total, setTotal] = useState(0)
  const [statusFilter, setStatusFilter] = useState<TaskStatus | ''>('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchTasks = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await listTasks({
        page,
        limit: LIMIT,
        status: statusFilter || undefined,
      })
      setTasks(res.data)
      setTotalPages(res.totalPages)
      setTotal(res.total)
    } catch (err) {
      setError(getErrorMessage(err))
    } finally {
      setLoading(false)
    }
  }, [page, statusFilter])

  useEffect(() => {
    fetchTasks()
  }, [fetchTasks])

  async function handleCreate(input: CreateTaskInput) {
    await createTask(input)
    if (page !== 1) setPage(1)
    else await fetchTasks()
  }

  async function handleUpdate(id: string, input: UpdateTaskInput) {
    try {
      const updated = await updateTask(id, input)
      setTasks((prev) => prev.map((t) => (t.id === id ? updated : t)))
      if (input.status && statusFilter && updated.status !== statusFilter) {
        await fetchTasks()
      }
    } catch (err) {
      setError(getErrorMessage(err))
      throw err
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteTask(id)
      const remaining = tasks.length - 1
      if (remaining === 0 && page > 1) setPage(page - 1)
      else await fetchTasks()
    } catch (err) {
      setError(getErrorMessage(err))
      throw err
    }
  }

  function handleStatusFilter(status: TaskStatus | '') {
    setStatusFilter(status)
    setPage(1)
  }

  return (
    <Box minH="100vh" bg="gray.50" py={{ base: 4, md: 8 }}>
      <Container maxW="3xl" px={{ base: 3, md: 6 }}>
        <Stack gap={6}>
          <Box>
            <Heading size={{ base: 'lg', md: 'xl' }}>Minhas tarefas</Heading>
            <Text color="gray.600" mt={1}>
              {total} {total === 1 ? 'tarefa' : 'tarefas'} no total
            </Text>
          </Box>

          <TaskForm onSubmit={handleCreate} />

          <FilterBar
            status={statusFilter}
            onStatusChange={handleStatusFilter}
          />

          {error && (
            <Box
              bg="red.50"
              color="red.700"
              borderWidth="1px"
              borderColor="red.200"
              p={3}
              borderRadius="md"
            >
              <Text fontSize="sm">{error}</Text>
            </Box>
          )}

          <TaskList
            tasks={tasks}
            loading={loading}
            onUpdate={handleUpdate}
            onDelete={handleDelete}
          />

          <Pagination
            page={page}
            totalPages={totalPages}
            onChange={setPage}
          />
        </Stack>
      </Container>
    </Box>
  )
}

export default App
