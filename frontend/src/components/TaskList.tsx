import { Box, Spinner, Stack, Text } from '@chakra-ui/react'
import type { Task, UpdateTaskInput } from '../types'
import { TaskItem } from './TaskItem'

interface Props {
  tasks: Task[]
  loading: boolean
  onUpdate: (id: string, input: UpdateTaskInput) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export function TaskList({ tasks, loading, onUpdate, onDelete }: Props) {
  if (loading) {
    return (
      <Box textAlign="center" py={10}>
        <Spinner size="lg" />
      </Box>
    )
  }

  if (tasks.length === 0) {
    return (
      <Box
        bg="white"
        p={6}
        borderWidth="1px"
        borderColor="gray.200"
        borderRadius="lg"
        textAlign="center"
      >
        <Text color="gray.500">Nenhuma tarefa encontrada.</Text>
      </Box>
    )
  }

  return (
    <Stack gap={3}>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={onUpdate}
          onDelete={onDelete}
        />
      ))}
    </Stack>
  )
}
