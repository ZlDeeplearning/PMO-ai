import { Entity, Column, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Project } from './project.entity';

export enum TaskStatus {
  NotStarted = 'not_started',
  InProgress = 'in_progress',
  Completed = 'completed',
  Blocked = 'blocked',
}

@Entity('tasks')
export class Task extends BaseEntity {
  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ type: 'enum', enum: TaskStatus, default: TaskStatus.NotStarted })
  status: TaskStatus;

  @Column({ name: 'project_id' })
  projectId: string;

  @ManyToOne(() => Project, project => project.tasks)
  @JoinColumn({ name: 'project_id' })
  project: Project;

  @Column({ type: 'date', nullable: true })
  dueDate: Date;

  @Column({ name: 'estimated_hours', type: 'int', nullable: true })
  estimatedHours: number;

  @Column({ name: 'actual_hours', type: 'int', nullable: true })
  actualHours: number;

  @Column({ name: 'parent_task_id', nullable: true })
  parentTaskId: string;

  @Column({ type: 'int', nullable: true })
  priority: number;
}
