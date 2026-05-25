import { Badge } from '@chakra-ui/react'
import type { TaskStatus } from '../types'

const COLORS: Record<TaskStatus, string> = {
  'pendente': 'yellow',
  'em andamento': 'blue',
  'concluída': 'green',
}

interface Props {
  status: TaskStatus
}

export function StatusBadge({ status }: Props) {
  return (
    <Badge colorPalette={COLORS[status]} variant="subtle" px={2} py={1}>
      {status}
    </Badge>
  )
}
