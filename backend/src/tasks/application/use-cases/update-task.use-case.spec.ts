import { NotFoundException } from '@nestjs/common';
import { UpdateTaskUseCase } from './update-task.use-case';
import { TaskRepository } from '../../domain/task.repository';
import { TaskStatus } from '../../domain/task-status.enum';
import { Task } from '../../domain/task.entity';

const makeRepo = (): jest.Mocked<TaskRepository> =>
  ({ update: jest.fn() }) as unknown as jest.Mocked<TaskRepository>;

const makeTask = (overrides: Partial<Task> = {}): Task => ({
  id: 'uuid-1',
  title: 'Tarefa original',
  description: '',
  status: TaskStatus.PENDING,
  createdAt: new Date('2024-01-01'),
  ...overrides,
});

describe('UpdateTaskUseCase', () => {
  it('retorna a tarefa atualizada', async () => {
    const repo = makeRepo();
    const updated = makeTask({ title: 'Novo título', status: TaskStatus.IN_PROGRESS });
    repo.update.mockResolvedValue(updated);

    const result = await new UpdateTaskUseCase(repo).execute('uuid-1', {
      title: 'Novo título',
      status: TaskStatus.IN_PROGRESS,
    });

    expect(repo.update).toHaveBeenCalledWith('uuid-1', {
      title: 'Novo título',
      status: TaskStatus.IN_PROGRESS,
    });
    expect(result).toEqual(updated);
  });

  it('lança NotFoundException quando tarefa não existe', async () => {
    const repo = makeRepo();
    repo.update.mockResolvedValue(null);

    await expect(
      new UpdateTaskUseCase(repo).execute('uuid-inexistente', { title: 'X' }),
    ).rejects.toThrow(NotFoundException);
  });
});
