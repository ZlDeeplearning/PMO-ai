import { TasksService } from './tasks.service';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';
import { Task, TaskStatus } from '../entities/task.entity';
export declare class TasksController {
    private readonly tasksService;
    constructor(tasksService: TasksService);
    create(req: any, createTaskDto: CreateTaskDto): Promise<Task>;
    findAll(projectId?: string): Promise<Task[]>;
    getProjectTasks(projectId: string, req: any): Promise<Task[]>;
    findOne(id: string, req: any): Promise<Task>;
    update(id: string, req: any, updateTaskDto: UpdateTaskDto): Promise<Task>;
    updateStatus(id: string, req: any, status: TaskStatus): Promise<Task>;
    remove(id: string, req: any): Promise<void>;
}
