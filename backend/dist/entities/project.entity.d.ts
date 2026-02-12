import { BaseEntity } from './base.entity';
import { User } from './user.entity';
import { Task } from './task.entity';
export declare enum ProjectStatus {
    Planning = "planning",
    Active = "active",
    OnHold = "on_hold",
    Completed = "completed",
    Cancelled = "cancelled"
}
export declare enum Priority {
    Low = "low",
    Medium = "medium",
    High = "high",
    Critical = "critical"
}
export declare class Project extends BaseEntity {
    name: string;
    description: string;
    status: ProjectStatus;
    priority: Priority;
    ownerId: string;
    owner: User;
    startDate: Date;
    endDate: Date;
    plannedEndDate: Date;
    estimatedBudget: number;
    actualBudget: number;
    tasks: Task[];
}
