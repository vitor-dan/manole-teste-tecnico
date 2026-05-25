import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task } from '../../domain/task.entity';
import { PaginatedResult, Pagination, TaskFilters, TaskRepository } from '../../domain/task.repository';
import { TaskOrmEntity } from './task-orm.entity';

@Injectable()
export class TaskOrmRepository extends TaskRepository {
  constructor(
    @InjectRepository(TaskOrmEntity)
    private readonly repo: Repository<TaskOrmEntity>,
  ) {
    super();
  }

  async create(data: Omit<Task, 'id' | 'createdAt'>): Promise<Task> {
    const entity = this.repo.create(data);
    return this.repo.save(entity);
  }

  async findAll(filters: TaskFilters, pagination: Pagination): Promise<PaginatedResult<Task>> {
    const { page, limit } = pagination;
    const query = this.repo.createQueryBuilder('task');

    if (filters.status) {
      query.where('task.status = :status', { status: filters.status });
    }

    const [data, total] = await query
      .orderBy('task.createdAt', 'DESC')
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    return { data, total, page, limit, totalPages: Math.ceil(total / limit) };
  }

  async findById(id: string): Promise<Task | null> {
    return this.repo.findOneBy({ id });
  }

  async update(id: string, data: Partial<Pick<Task, 'title' | 'description' | 'status'>>): Promise<Task | null> {
    const exists = await this.repo.findOneBy({ id });
    if (!exists) return null;
    await this.repo.update(id, data);
    return this.repo.findOneBy({ id });
  }

  async delete(id: string): Promise<boolean> {
    const result = await this.repo.delete(id);
    return (result.affected ?? 0) > 0;
  }
}
