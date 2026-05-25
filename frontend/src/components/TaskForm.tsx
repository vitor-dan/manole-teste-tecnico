import { useState } from 'react'
import {
  Accordion,
  Box,
  Button,
  Input,
  Stack,
  Text,
  Textarea,
} from '@chakra-ui/react'
import type { CreateTaskInput } from '../types'

interface Props {
  onSubmit: (input: CreateTaskInput) => Promise<void>
}

export function TaskForm({ onSubmit }: Props) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: { preventDefault(): void }) {
    e.preventDefault()
    if (!title.trim()) {
      setError('O título é obrigatório')
      return
    }
    setError(null)
    setSubmitting(true)
    try {
      await onSubmit({
        title: title.trim(),
        description: description.trim() || undefined,
      })
      setTitle('')
      setDescription('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar tarefa')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <Accordion.Root
      collapsible
      bg="white"
      borderWidth="1px"
      borderColor="gray.200"
      borderRadius="lg"
      shadow="sm"
    >
      <Accordion.Item value="nova-tarefa" border="none">
        <Accordion.ItemTrigger px={{ base: 4, md: 6 }} py={4} _hover={{ bg: 'gray.50' }} borderRadius="lg">
          <Text fontWeight="semibold" fontSize="md" flex="1">
            + Nova tarefa
          </Text>
          <Accordion.ItemIndicator />
        </Accordion.ItemTrigger>
        <Accordion.ItemContent>
          <Box px={{ base: 4, md: 6 }} pb={{ base: 4, md: 6 }}>
          <form onSubmit={handleSubmit}>
            <Stack gap={3}>
              <Box>
                <Text fontSize="sm" mb={1} fontWeight="medium">
                  Título
                </Text>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Ex: Implementar login"
                  maxLength={255}
                />
              </Box>
              <Box>
                <Text fontSize="sm" mb={1} fontWeight="medium">
                  Descrição
                </Text>
                <Textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Detalhes da tarefa (opcional)"
                  maxLength={1000}
                  rows={3}
                />
              </Box>
              {error && (
                <Text color="red.500" fontSize="sm">
                  {error}
                </Text>
              )}
              <Button
                type="submit"
                colorPalette="blue"
                loading={submitting}
                alignSelf={{ base: 'stretch', md: 'flex-start' }}
              >
                Adicionar
              </Button>
            </Stack>
          </form>
          </Box>
        </Accordion.ItemContent>
      </Accordion.Item>
    </Accordion.Root>
  )
}
