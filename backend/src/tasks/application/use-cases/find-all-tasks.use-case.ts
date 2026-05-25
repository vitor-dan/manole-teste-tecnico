import { Injectable } from '@nestjs/common';
import { PaginatedResult, TaskRepository } from '../../domain/task.repository';
import { Task } from '../../domain/task.entity';
import { TaskQueryDto } from '../dtos/task-query.dto';

@Injectable()
export class FindAllTasksUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  execute(query: TaskQueryDto): Promise<PaginatedResult<Task>> {
    return this.taskRepository.findAll(
      { status: query.status },
      { page: query.page ?? 1, limit: query.limit ?? 10 },
    );
  }
}
