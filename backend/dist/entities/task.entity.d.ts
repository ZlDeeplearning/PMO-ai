import { BaseEntity } from './base.entity';
import { Project } from './project.entity';
export declare enum TaskStatus {
    NotStarted = "not_started",
    InProgress = "in_progress",
    Completed = "completed",
    Blocked = "blocked"
}
export declare class Task extends BaseEntity {
    name: string;
    description: string;
    status: TaskStatus;
    projectId: string;
    project: Project;
    dueDate: Date;
    estimatedHours: number;
    actualHours: number;
    parentTaskId: string;
    priority: number;
}
