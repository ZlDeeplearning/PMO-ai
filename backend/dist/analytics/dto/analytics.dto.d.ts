export interface RiskAssessmentDto {
    projectId: string;
    level: 'low' | 'medium' | 'high' | 'critical';
    risks: string[];
    recommendations: string[];
}
export interface ProjectAnalysisDto {
    projectId: string;
    progress: number;
    budgetUtilization: number;
    taskCompletionRate: number;
    estimatedCompletionDate: string;
    riskLevel: 'low' | 'medium' | 'high' | 'critical';
    recommendations: string[];
}
export interface ResourceOptimizationDto {
    projectId: string;
    teamUtilization: number;
    bottlenecks: string[];
    suggestions: string[];
}
