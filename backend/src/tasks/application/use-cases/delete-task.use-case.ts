import { Injectable, NotFoundException } from '@nestjs/common';
import { TaskRepository } from '../../domain/task.repository';

@Injectable()
export class DeleteTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  async execute(id: string): Promise<void> {
    const deleted = await this.taskRepository.delete(id);
    if (!deleted) throw new NotFoundException(`Tarefa com id "${id}" não encontrada`);
  }
}
