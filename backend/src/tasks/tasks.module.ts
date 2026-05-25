import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateTaskUseCase } from './application/use-cases/create-task.use-case';
import { DeleteTaskUseCase } from './application/use-cases/delete-task.use-case';
import { FindAllTasksUseCase } from './application/use-cases/find-all-tasks.use-case';
import { FindTaskByIdUseCase } from './application/use-cases/find-task-by-id.use-case';
import { UpdateTaskUseCase } from './application/use-cases/update-task.use-case';
import { TaskRepository } from './domain/task.repository';
import { TaskOrmEntity } from './infrastructure/persistence/task-orm.entity';
import { TaskOrmRepository } from './infrastructure/persistence/task-orm.repository';
import { TasksController } from './presentation/tasks.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TaskOrmEntity])],
  controllers: [TasksController],
  providers: [
    { provide: TaskRepository, useClass: TaskOrmRepository },
    CreateTaskUseCase,
    FindAllTasksUseCase,
    FindTaskByIdUseCase,
    UpdateTaskUseCase,
    DeleteTaskUseCase,
  ],
})
export class TasksModule {}
