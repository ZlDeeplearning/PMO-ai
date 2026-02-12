import { Repository } from 'typeorm';
import { Task, TaskStatus } from '../entities/task.entity';
import { Project } from '../entities/project.entity';
import { User } from '../entities/user.entity';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';
export declare class TasksService {
    private taskRepository;
    private projectRepository;
    private userRepository;
    constructor(taskRepository: Repository<Task>, projectRepository: Repository<Project>, userRepository: Repository<User>);
    create(userId: string, createTaskDto: CreateTaskDto): Promise<Task>;
    findAll(projectId?: string): Promise<Task[]>;
    findOne(id: string, userId: string): Promise<Task>;
    update(id: string, userId: string, updateTaskDto: UpdateTaskDto): Promise<Task>;
    remove(id: string, userId: string): Promise<void>;
    updateStatus(id: string, userId: string, status: TaskStatus): Promise<Task>;
    getProjectTasks(projectId: string, userId: string): Promise<Task[]>;
}
