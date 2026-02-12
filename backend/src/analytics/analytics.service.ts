import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from '../entities/project.entity';
import { Task, TaskStatus } from '../entities/task.entity';
import { RiskAssessmentDto, ProjectAnalysisDto, ResourceOptimizationDto } from './dto/analytics.dto';

@Injectable()
export class AnalyticsService {
  constructor(
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
  ) {}

  async analyzeProject(projectId: string): Promise<ProjectAnalysisDto> {
    const project = await this.projectRepository.findOne({
      where: { id: projectId },
      relations: ['tasks'],
    });

    if (!project) {
      throw new Error('项目不存在');
    }

    const tasks = project.tasks || [];
    const completedTasks = tasks.filter(t => t.status === TaskStatus.Completed);
    const totalTasks = tasks.length;
    const taskCompletionRate = totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0;

    const startDate = project.startDate ? new Date(project.startDate) : new Date();
    const endDate = project.plannedEndDate ? new Date(project.plannedEndDate) : new Date();
    const totalDays = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const elapsedDays = Math.ceil((new Date().getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
    const progress = totalDays > 0 ? Math.min(100, (elapsedDays / totalDays) * 100) : 0;

    const budgetUtilization = project.estimatedBudget && project.actualBudget 
      ? (project.actualBudget / project.estimatedBudget) * 100 
      : 0;

    const riskLevel = this.calculateRiskLevel(taskCompletionRate, budgetUtilization, progress);

    const recommendations = this.generateRecommendations(project, taskCompletionRate, budgetUtilization);

    return {
      projectId,
      progress: Math.round(progress),
      budgetUtilization: Math.round(budgetUtilization),
      taskCompletionRate: Math.round(taskCompletionRate),
      estimatedCompletionDate: endDate.toISOString(),
      riskLevel,
      recommendations,
    };
  }

  async assessRisks(projectId: string): Promise<RiskAssessmentDto> {
    const project = await this.projectRepository.findOne({
      where: { id: projectId },
      relations: ['tasks'],
    });

    if (!project) {
      throw new Error('项目不存在');
    }

    const tasks = project.tasks || [];
    const overdueTasks = tasks.filter(t => {
      return t.dueDate && new Date(t.dueDate) < new Date() && t.status !== TaskStatus.Completed;
    });
    const blockedTasks = tasks.filter(t => t.status === TaskStatus.Blocked);
    const highPriorityTasks = tasks.filter(t => (t.priority || 0) >= 8 && t.status !== TaskStatus.Completed);

    const risks: string[] = [];
    if (overdueTasks.length > 0) {
      risks.push(`有 ${overdueTasks.length} 个任务已逾期`);
    }
    if (blockedTasks.length > 0) {
      risks.push(`有 ${blockedTasks.length} 个任务被阻塞`);
    }
    if (highPriorityTasks.length > 0) {
      risks.push(`有 ${highPriorityTasks.length} 个高优先级任务未完成`);
    }
    if (project.estimatedBudget && project.actualBudget && project.actualBudget > project.estimatedBudget * 1.2) {
      risks.push('预算超支超过20%');
    }

    const riskLevel = this.calculateRiskLevelFromRisks(risks);

    return {
      projectId,
      level: riskLevel,
      risks,
      recommendations: this.generateRiskRecommendations(risks),
    };
  }

  async optimizeResources(projectId: string): Promise<ResourceOptimizationDto> {
    const project = await this.projectRepository.findOne({
      where: { id: projectId },
      relations: ['tasks'],
    });

    if (!project) {
      throw new Error('项目不存在');
    }

    const tasks = project.tasks || [];
    const inProgressTasks = tasks.filter(t => t.status === TaskStatus.InProgress);
    
    const teamUtilization = tasks.length > 0 
      ? (inProgressTasks.length / tasks.length) * 100 
      : 0;

    const bottlenecks: string[] = [];
    if (inProgressTasks.length > 10) {
      bottlenecks.push('同时进行的任务过多，可能影响效率');
    }
    const overdueInProgress = inProgressTasks.filter(t => {
      return t.dueDate && new Date(t.dueDate) < new Date();
    });
    if (overdueInProgress.length > 0) {
      bottlenecks.push('有进行中的任务已逾期');
    }

    const suggestions: string[] = [];
    if (inProgressTasks.length < tasks.length * 0.3) {
      suggestions.push('建议分配更多任务以保持团队生产力');
    }
    if (tasks.filter(t => t.status === TaskStatus.Completed).length === 0) {
      suggestions.push('项目尚无完成的任务，建议尽快推进');
    }

    return {
      projectId,
      teamUtilization: Math.round(teamUtilization),
      bottlenecks,
      suggestions,
    };
  }

  private calculateRiskLevel(taskCompletion: number, budgetUtil: number, progress: number): 'low' | 'medium' | 'high' | 'critical' {
    const riskScore = (100 - taskCompletion) * 0.4 + Math.max(0, budgetUtil - 100) * 0.3 + Math.abs(50 - progress) * 0.3;
    
    if (riskScore >= 70) return 'critical';
    if (riskScore >= 50) return 'high';
    if (riskScore >= 30) return 'medium';
    return 'low';
  }

  private calculateRiskLevelFromRisks(risks: string[]): 'low' | 'medium' | 'high' | 'critical' {
    if (risks.length >= 4) return 'critical';
    if (risks.length >= 3) return 'high';
    if (risks.length >= 2) return 'medium';
    if (risks.length >= 1) return 'low';
    return 'low';
  }

  private generateRecommendations(project: Project, taskCompletion: number, budgetUtil: number): string[] {
    const recommendations: string[] = [];

    if (taskCompletion < 50) {
      recommendations.push('任务完成率较低，建议检查任务分配和时间安排');
    }

    if (budgetUtil > 100) {
      recommendations.push('预算已超支，建议优化成本控制');
    } else if (budgetUtil > 80) {
      recommendations.push('预算使用接近上限，建议监控支出');
    }

    if (project.status === 'active' && (!project.plannedEndDate || new Date(project.plannedEndDate) < new Date())) {
      recommendations.push('项目计划结束日期已过，请更新项目计划或状态');
    }

    return recommendations;
  }

  private generateRiskRecommendations(risks: string[]): string[] {
    const recommendations: string[] = [];

    if (risks.some(r => r.includes('逾期'))) {
      recommendations.push('优先处理逾期任务，或重新评估任务截止日期');
    }

    if (risks.some(r => r.includes('阻塞'))) {
      recommendations.push('识别并解决阻塞任务的问题，确保项目进度');
    }

    if (risks.some(r => r.includes('预算'))) {
      recommendations.push('审查预算使用情况，考虑调整项目范围或增加预算');
    }

    return recommendations;
  }
}
