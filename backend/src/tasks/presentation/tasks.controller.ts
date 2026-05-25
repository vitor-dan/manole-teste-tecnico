import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { CreateTaskDto } from '../application/dtos/create-task.dto';
import { TaskQueryDto } from '../application/dtos/task-query.dto';
import { UpdateTaskDto } from '../application/dtos/update-task.dto';
import { CreateTaskUseCase } from '../application/use-cases/create-task.use-case';
import { DeleteTaskUseCase } from '../application/use-cases/delete-task.use-case';
import { FindAllTasksUseCase } from '../application/use-cases/find-all-tasks.use-case';
import { FindTaskByIdUseCase } from '../application/use-cases/find-task-by-id.use-case';
import { UpdateTaskUseCase } from '../application/use-cases/update-task.use-case';

@Controller('tasks')
export class TasksController {
  constructor(
    private readonly createTask: CreateTaskUseCase,
    private readonly findAllTasks: FindAllTasksUseCase,
    private readonly findTaskById: FindTaskByIdUseCase,
    private readonly updateTask: UpdateTaskUseCase,
    private readonly deleteTask: DeleteTaskUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  create(@Body() dto: CreateTaskDto) {
    return this.createTask.execute(dto);
  }

  @Get()
  findAll(@Query() query: TaskQueryDto) {
    return this.findAllTasks.execute(query);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.findTaskById.execute(id);
  }

  @Put(':id')
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateTaskDto) {
    return this.updateTask.execute(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.deleteTask.execute(id);
  }
}
