import { FindAllTasksUseCase } from './find-all-tasks.use-case';
import { TaskRepository, PaginatedResult } from '../../domain/task.repository';
import { TaskStatus } from '../../domain/task-status.enum';
import { Task } from '../../domain/task.entity';

const makeRepo = (): jest.Mocked<TaskRepository> =>
  ({ findAll: jest.fn() }) as unknown as jest.Mocked<TaskRepository>;

const makePaginated = (overrides: Partial<PaginatedResult<Task>> = {}): PaginatedResult<Task> => ({
  data: [],
  total: 0,
  page: 1,
  limit: 10,
  totalPages: 0,
  ...overrides,
});

describe('FindAllTasksUseCase', () => {
  it('repassa filtros e paginação ao repositório', async () => {
    const repo = makeRepo();
    repo.findAll.mockResolvedValue(makePaginated());

    await new FindAllTasksUseCase(repo).execute({ status: TaskStatus.PENDING, page: 2, limit: 5 });

    expect(repo.findAll).toHaveBeenCalledWith(
      { status: TaskStatus.PENDING },
      { page: 2, limit: 5 },
    );
  });

  it('usa página 1 e limite 10 como padrão quando não informados', async () => {
    const repo = makeRepo();
    repo.findAll.mockResolvedValue(makePaginated());

    await new FindAllTasksUseCase(repo).execute({});

    expect(repo.findAll).toHaveBeenCalledWith({ status: undefined }, { page: 1, limit: 10 });
  });

  it('retorna o resultado paginado do repositório', async () => {
    const repo = makeRepo();
    const paginated = makePaginated({ total: 1, totalPages: 1 });
    repo.findAll.mockResolvedValue(paginated);

    const result = await new FindAllTasksUseCase(repo).execute({});

    expect(result).toEqual(paginated);
  });
});
