import { CreateTaskUseCase } from './create-task.use-case';
import { TaskRepository } from '../../domain/task.repository';
import { TaskStatus } from '../../domain/task-status.enum';
import { Task } from '../../domain/task.entity';

const makeRepo = (): jest.Mocked<TaskRepository> =>
  ({ create: jest.fn() }) as unknown as jest.Mocked<TaskRepository>;

const makeTask = (overrides: Partial<Task> = {}): Task => ({
  id: 'uuid-1',
  title: 'Tarefa teste',
  description: '',
  status: TaskStatus.PENDING,
  createdAt: new Date('2024-01-01'),
  ...overrides,
});

describe('CreateTaskUseCase', () => {
  it('cria tarefa com status pendente e descrição vazia quando não informada', async () => {
    const repo = makeRepo();
    const task = makeTask();
    repo.create.mockResolvedValue(task);

    const result = await new CreateTaskUseCase(repo).execute({ title: 'Tarefa teste' });

    expect(repo.create).toHaveBeenCalledWith({
      title: 'Tarefa teste',
      description: '',
      status: TaskStatus.PENDING,
    });
    expect(result).toEqual(task);
  });

  it('repassa a descrição quando informada', async () => {
    const repo = makeRepo();
    const task = makeTask({ description: 'Detalhe' });
    repo.create.mockResolvedValue(task);

    await new CreateTaskUseCase(repo).execute({ title: 'Tarefa teste', description: 'Detalhe' });

    expect(repo.create).toHaveBeenCalledWith(
      expect.objectContaining({ description: 'Detalhe' }),
    );
  });
});
