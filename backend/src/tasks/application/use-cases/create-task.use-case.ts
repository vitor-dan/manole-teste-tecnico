import { Injectable } from '@nestjs/common';
import { Task } from '../../domain/task.entity';
import { TaskRepository } from '../../domain/task.repository';
import { TaskStatus } from '../../domain/task-status.enum';
import { CreateTaskDto } from '../dtos/create-task.dto';

@Injectable()
export class CreateTaskUseCase {
  constructor(private readonly taskRepository: TaskRepository) {}

  execute(dto: CreateTaskDto): Promise<Task> {
    return this.taskRepository.create({
      title: dto.title,
      description: dto.description ?? '',
      status: TaskStatus.PENDING,
    });
  }
}
