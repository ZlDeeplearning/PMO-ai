import { ProjectsService } from './projects.service';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';
import { Project } from '../entities/project.entity';
export declare class ProjectsController {
    private readonly projectsService;
    constructor(projectsService: ProjectsService);
    create(req: any, createProjectDto: CreateProjectDto): Promise<Project>;
    findAll(req: any): Promise<Project[]>;
    getStats(req: any): Promise<{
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
    findOne(id: string, req: any): Promise<Project>;
    update(id: string, req: any, updateProjectDto: UpdateProjectDto): Promise<Project>;
    remove(id: string, req: any): Promise<void>;
}
