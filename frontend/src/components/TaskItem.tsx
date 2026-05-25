import { useState } from 'react'
import {
  Box,
  Button,
  Flex,
  HStack,
  Heading,
  Input,
  NativeSelect,
  Stack,
  Text,
  Textarea,
} from '@chakra-ui/react'
import type { Task, TaskStatus, UpdateTaskInput } from '../types'
import { TASK_STATUSES } from '../types'
import { StatusBadge } from './StatusBadge'

interface Props {
  task: Task
  onUpdate: (id: string, input: UpdateTaskInput) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export function TaskItem({ task, onUpdate, onDelete }: Props) {
  const [editing, setEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description)
  const [busy, setBusy] = useState(false)

  async function handleStatusChange(status: TaskStatus) {
    setBusy(true)
    try {
      await onUpdate(task.id, { status })
    } finally {
      setBusy(false)
    }
  }

  async function handleSave() {
    setBusy(true)
    try {
      await onUpdate(task.id, {
        title: title.trim(),
        description: description.trim(),
      })
      setEditing(false)
    } finally {
      setBusy(false)
    }
  }

  function handleCancel() {
    setTitle(task.title)
    setDescription(task.description)
    setEditing(false)
  }

  async function handleDelete() {
    if (!confirm(`Excluir a tarefa "${task.title}"?`)) return
    setBusy(true)
    try {
      await onDelete(task.id)
    } finally {
      setBusy(false)
    }
  }

  const createdAt = new Date(task.createdAt).toLocaleString('pt-BR')

  return (
    <Box
      bg="white"
      p={{ base: 3, md: 4 }}
      borderWidth="1px"
      borderColor="gray.200"
      borderRadius="lg"
      shadow="sm"
    >
      {editing ? (
        <Stack gap={3}>
          <Input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            maxLength={255}
          />
          <Textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            maxLength={1000}
            rows={3}
          />
          <HStack justify="flex-end">
            <Button variant="ghost" onClick={handleCancel} disabled={busy}>
              Cancelar
            </Button>
            <Button colorPalette="blue" onClick={handleSave} loading={busy}>
              Salvar
            </Button>
          </HStack>
        </Stack>
      ) : (
        <Stack gap={3}>
          <Flex
            justify="space-between"
            align={{ base: 'flex-start', sm: 'center' }}
            direction={{ base: 'column', sm: 'row' }}
            gap={2}
          >
            <Heading size="sm" wordBreak="break-word">
              {task.title}
            </Heading>
            <StatusBadge status={task.status} />
          </Flex>
          {task.description && (
            <Text color="gray.600" whiteSpace="pre-wrap" fontSize="sm">
              {task.description}
            </Text>
          )}
          <Text fontSize="xs" color="gray.500">
            Criada em {createdAt}
          </Text>
          <Flex
            direction={{ base: 'column', sm: 'row' }}
            gap={2}
            align={{ base: 'stretch', sm: 'center' }}
            justify="space-between"
          >
            <Box maxW={{ base: '100%', sm: '220px' }}>
              <NativeSelect.Root size="sm" disabled={busy}>
                <NativeSelect.Field
                  value={task.status}
                  onChange={(e) =>
                    handleStatusChange(e.target.value as TaskStatus)
                  }
                >
                  {TASK_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </NativeSelect.Field>
                <NativeSelect.Indicator />
              </NativeSelect.Root>
            </Box>
            <HStack justify={{ base: 'flex-end', sm: 'flex-end' }}>
              <Button
                size="sm"
                variant="outline"
                onClick={() => setEditing(true)}
                disabled={busy}
              >
                Editar
              </Button>
              <Button
                size="sm"
                colorPalette="red"
                variant="outline"
                onClick={handleDelete}
                disabled={busy}
              >
                Excluir
              </Button>
            </HStack>
          </Flex>
        </Stack>
      )}
    </Box>
  )
}
