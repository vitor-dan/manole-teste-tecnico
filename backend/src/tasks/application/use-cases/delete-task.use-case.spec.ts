import { NotFoundException } from '@nestjs/common';
import { DeleteTaskUseCase } from './delete-task.use-case';
import { TaskRepository } from '../../domain/task.repository';

const makeRepo = (): jest.Mocked<TaskRepository> =>
  ({ delete: jest.fn() }) as unknown as jest.Mocked<TaskRepository>;

describe('DeleteTaskUseCase', () => {
  it('resolve sem erro quando tarefa é deletada com sucesso', async () => {
    const repo = makeRepo();
    repo.delete.mockResolvedValue(true);

    await expect(new DeleteTaskUseCase(repo).execute('uuid-1')).resolves.toBeUndefined();
    expect(repo.delete).toHaveBeenCalledWith('uuid-1');
  });

  it('lança NotFoundException quando tarefa não existe', async () => {
    const repo = makeRepo();
    repo.delete.mockResolvedValue(false);

    await expect(new DeleteTaskUseCase(repo).execute('uuid-inexistente')).rejects.toThrow(
      NotFoundException,
    );
  });
});
