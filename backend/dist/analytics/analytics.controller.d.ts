import { AnalyticsService } from './analytics.service';
export declare class AnalyticsController {
    private readonly analyticsService;
    constructor(analyticsService: AnalyticsService);
    analyzeProject(projectId: string): Promise<import("./dto/analytics.dto").ProjectAnalysisDto>;
    assessRisks(projectId: string): Promise<import("./dto/analytics.dto").RiskAssessmentDto>;
    optimizeResources(projectId: string): Promise<import("./dto/analytics.dto").ResourceOptimizationDto>;
    getDashboard(req: any): Promise<{
        message: string;
        userId: any;
        timestamp: string;
    }>;
}
