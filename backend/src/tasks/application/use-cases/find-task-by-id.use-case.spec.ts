import { NotFoundException } from '@nestjs/common';
import { FindTaskByIdUseCase } from './find-task-by-id.use-case';
import { TaskRepository } from '../../domain/task.repository';
import { TaskStatus } from '../../domain/task-status.enum';
import { Task } from '../../domain/task.entity';

const makeRepo = (): jest.Mocked<TaskRepository> =>
  ({ findById: jest.fn() }) as unknown as jest.Mocked<TaskRepository>;

const makeTask = (): Task => ({
  id: 'uuid-1',
  title: 'Tarefa teste',
  description: '',
  status: TaskStatus.PENDING,
  createdAt: new Date('2024-01-01'),
});

describe('FindTaskByIdUseCase', () => {
  it('retorna a tarefa quando encontrada', async () => {
    const repo = makeRepo();
    const task = makeTask();
    repo.findById.mockResolvedValue(task);

    const result = await new FindTaskByIdUseCase(repo).execute('uuid-1');

    expect(result).toEqual(task);
    expect(repo.findById).toHaveBeenCalledWith('uuid-1');
  });

  it('lança NotFoundException quando tarefa não existe', async () => {
    const repo = makeRepo();
    repo.findById.mockResolvedValue(null);

    await expect(new FindTaskByIdUseCase(repo).execute('uuid-inexistente')).rejects.toThrow(
      NotFoundException,
    );
  });
});
