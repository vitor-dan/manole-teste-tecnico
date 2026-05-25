import { Button, Flex, Text } from '@chakra-ui/react'

interface Props {
  page: number
  totalPages: number
  onChange: (page: number) => void
}

export function Pagination({ page, totalPages, onChange }: Props) {
  if (totalPages <= 1) return null

  return (
    <Flex justify="center" align="center" gap={3} pt={2}>
      <Button
        size="sm"
        variant="outline"
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
      >
        Anterior
      </Button>
      <Text fontSize="sm" color="gray.600">
        Página {page} de {totalPages}
      </Text>
      <Button
        size="sm"
        variant="outline"
        onClick={() => onChange(page + 1)}
        disabled={page >= totalPages}
      >
        Próxima
      </Button>
    </Flex>
  )
}
