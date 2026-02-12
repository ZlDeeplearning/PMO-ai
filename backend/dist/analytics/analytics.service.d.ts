import { Repository } from 'typeorm';
import { Project } from '../entities/project.entity';
import { Task } from '../entities/task.entity';
import { RiskAssessmentDto, ProjectAnalysisDto, ResourceOptimizationDto } from './dto/analytics.dto';
export declare class AnalyticsService {
    private projectRepository;
    private taskRepository;
    constructor(projectRepository: Repository<Project>, taskRepository: Repository<Task>);
    analyzeProject(projectId: string): Promise<ProjectAnalysisDto>;
    assessRisks(projectId: string): Promise<RiskAssessmentDto>;
    optimizeResources(projectId: string): Promise<ResourceOptimizationDto>;
    private calculateRiskLevel;
    private calculateRiskLevelFromRisks;
    private generateRecommendations;
    private generateRiskRecommendations;
}
