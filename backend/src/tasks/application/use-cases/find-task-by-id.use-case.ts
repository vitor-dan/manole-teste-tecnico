import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from '../../domain/task.entity';
import { TaskRepository } from '../../domain/task.repository';

@Injectable()
export class FindTaskByIdUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string): Promise<Task> {
    const task = await this.taskRepository.findById(id);
    if (!task) throw new NotFoundException(`Tarefa com id "${id}" não encontrada`);
    return task;
  }
}
