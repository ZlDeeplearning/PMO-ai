import { TaskStatus } from '../../entities/task.entity';
export declare class CreateTaskDto {
    name: string;
    description?: string;
    status?: TaskStatus;
    projectId: string;
    dueDate?: string;
    estimatedHours?: number;
    actualHours?: number;
    parentTaskId?: string;
    priority?: number;
}
export declare class UpdateTaskDto extends CreateTaskDto {
}
