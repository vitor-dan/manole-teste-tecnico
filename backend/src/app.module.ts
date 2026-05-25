import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TaskOrmEntity } from './tasks/infrastructure/persistence/task-orm.entity';
import { TasksModule } from './tasks/tasks.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: process.env.DATABASE_PATH ?? 'tasks.db',
      entities: [TaskOrmEntity],
      synchronize: true,
    }),
    TasksModule,
  ],
})
export class AppModule {}
