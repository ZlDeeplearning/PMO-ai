import { Repository } from 'typeorm';
import { Project } from '../entities/project.entity';
import { User } from '../entities/user.entity';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';
export declare class ProjectsService {
    private projectRepository;
    private userRepository;
    constructor(projectRepository: Repository<Project>, userRepository: Repository<User>);
    create(userId: string, createProjectDto: CreateProjectDto): Promise<Project>;
    findAll(userId: string): Promise<Project[]>;
    findOne(id: string, userId: string): Promise<Project>;
    update(id: string, userId: string, updateProjectDto: UpdateProjectDto): Promise<Project>;
    remove(id: string, userId: string): Promise<void>;
    getProjectStats(userId: string): Promise<{
        total: number;
        byStatus: {
            planning: number;
            active: number;
            onHold: number;
            completed: number;
            cancelled: number;
        };
        byPriority: {
            low: number;
            medium: number;
            high: number;
            critical: number;
        };
    }>;
}
