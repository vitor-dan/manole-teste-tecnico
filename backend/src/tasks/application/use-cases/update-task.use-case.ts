import { Injectable, NotFoundException } from '@nestjs/common';
import { Task } from '../../domain/task.entity';
import { TaskRepository } from '../../domain/task.repository';
import { UpdateTaskDto } from '../dtos/update-task.dto';

@Injectable()
export class UpdateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string, dto: UpdateTaskDto): Promise<Task> {
    const task = await this.taskRepository.update(id, dto);
    if (!task) throw new NotFoundException(`Tarefa com id "${id}" não encontrada`);
    return task;
  }
}
