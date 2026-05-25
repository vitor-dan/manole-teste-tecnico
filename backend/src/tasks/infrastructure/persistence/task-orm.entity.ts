import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';
import { TaskStatus } from '../../domain/task-status.enum';

@Entity('tasks')
export class TaskOrmEntity {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 255 })
  title!: string;

  @Column({ length: 1000, default: '' })
  description!: string;

  @Column({ type: 'varchar', default: TaskStatus.PENDING })
  status!: TaskStatus;

  @CreateDateColumn()
  createdAt!: Date;
}
