import { ProjectStatus, Priority } from '../../entities/project.entity';
export declare class CreateProjectDto {
    name: string;
    description?: string;
    status?: ProjectStatus;
    priority?: Priority;
    startDate?: string;
    endDate?: string;
    plannedEndDate?: string;
    estimatedBudget?: number;
}
export declare class UpdateProjectDto extends CreateProjectDto {
}
