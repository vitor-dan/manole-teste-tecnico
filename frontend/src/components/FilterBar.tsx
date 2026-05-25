import { Box, Flex, NativeSelect, Text } from '@chakra-ui/react'
import type { TaskStatus } from '../types'
import { TASK_STATUSES } from '../types'

interface Props {
  status: TaskStatus | ''
  onStatusChange: (status: TaskStatus | '') => void
}

export function FilterBar({ status, onStatusChange }: Props) {
  return (
    <Flex
      direction={{ base: 'column', sm: 'row' }}
      align={{ base: 'stretch', sm: 'center' }}
      gap={2}
    >
      <Text fontSize="sm" fontWeight="medium" color="gray.700">
        Filtrar por status:
      </Text>
      <Box maxW={{ base: '100%', sm: '240px' }} flex={{ sm: '0 0 240px' }}>
        <NativeSelect.Root size="sm">
          <NativeSelect.Field
            value={status}
            onChange={(e) =>
              onStatusChange(e.target.value as TaskStatus | '')
            }
          >
            <option value="">Todas</option>
            {TASK_STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </NativeSelect.Field>
          <NativeSelect.Indicator />
        </NativeSelect.Root>
      </Box>
    </Flex>
  )
}
