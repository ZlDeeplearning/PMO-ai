"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnalyticsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const project_entity_1 = require("../entities/project.entity");
const task_entity_1 = require("../entities/task.entity");
let AnalyticsService = class AnalyticsService {
    projectRepository;
    taskRepository;
    constructor(projectRepository, taskRepository) {
        this.projectRepository = projectRepository;
        this.taskRepository = taskRepository;
    }
    async analyzeProject(projectId) {
        const project = await this.projectRepository.findOne({
            where: { id: projectId },
            relations: ['tasks'],
        });
        if (!project) {
            throw new Error('项目不存在');
        }
        const tasks = project.tasks || [];
        const completedTasks = tasks.filter(t => t.status === task_entity_1.TaskStatus.Completed);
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
    async assessRisks(projectId) {
        const project = await this.projectRepository.findOne({
            where: { id: projectId },
            relations: ['tasks'],
        });
        if (!project) {
            throw new Error('项目不存在');
        }
        const tasks = project.tasks || [];
        const overdueTasks = tasks.filter(t => {
            return t.dueDate && new Date(t.dueDate) < new Date() && t.status !== task_entity_1.TaskStatus.Completed;
        });
        const blockedTasks = tasks.filter(t => t.status === task_entity_1.TaskStatus.Blocked);
        const highPriorityTasks = tasks.filter(t => (t.priority || 0) >= 8 && t.status !== task_entity_1.TaskStatus.Completed);
        const risks = [];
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
    async optimizeResources(projectId) {
        const project = await this.projectRepository.findOne({
            where: { id: projectId },
            relations: ['tasks'],
        });
        if (!project) {
            throw new Error('项目不存在');
        }
        const tasks = project.tasks || [];
        const inProgressTasks = tasks.filter(t => t.status === task_entity_1.TaskStatus.InProgress);
        const teamUtilization = tasks.length > 0
            ? (inProgressTasks.length / tasks.length) * 100
            : 0;
        const bottlenecks = [];
        if (inProgressTasks.length > 10) {
            bottlenecks.push('同时进行的任务过多，可能影响效率');
        }
        const overdueInProgress = inProgressTasks.filter(t => {
            return t.dueDate && new Date(t.dueDate) < new Date();
        });
        if (overdueInProgress.length > 0) {
            bottlenecks.push('有进行中的任务已逾期');
        }
        const suggestions = [];
        if (inProgressTasks.length < tasks.length * 0.3) {
            suggestions.push('建议分配更多任务以保持团队生产力');
        }
        if (tasks.filter(t => t.status === task_entity_1.TaskStatus.Completed).length === 0) {
            suggestions.push('项目尚无完成的任务，建议尽快推进');
        }
        return {
            projectId,
            teamUtilization: Math.round(teamUtilization),
            bottlenecks,
            suggestions,
        };
    }
    calculateRiskLevel(taskCompletion, budgetUtil, progress) {
        const riskScore = (100 - taskCompletion) * 0.4 + Math.max(0, budgetUtil - 100) * 0.3 + Math.abs(50 - progress) * 0.3;
        if (riskScore >= 70)
            return 'critical';
        if (riskScore >= 50)
            return 'high';
        if (riskScore >= 30)
            return 'medium';
        return 'low';
    }
    calculateRiskLevelFromRisks(risks) {
        if (risks.length >= 4)
            return 'critical';
        if (risks.length >= 3)
            return 'high';
        if (risks.length >= 2)
            return 'medium';
        if (risks.length >= 1)
            return 'low';
        return 'low';
    }
    generateRecommendations(project, taskCompletion, budgetUtil) {
        const recommendations = [];
        if (taskCompletion < 50) {
            recommendations.push('任务完成率较低，建议检查任务分配和时间安排');
        }
        if (budgetUtil > 100) {
            recommendations.push('预算已超支，建议优化成本控制');
        }
        else if (budgetUtil > 80) {
            recommendations.push('预算使用接近上限，建议监控支出');
        }
        if (project.status === 'active' && (!project.plannedEndDate || new Date(project.plannedEndDate) < new Date())) {
            recommendations.push('项目计划结束日期已过，请更新项目计划或状态');
        }
        return recommendations;
    }
    generateRiskRecommendations(risks) {
        const recommendations = [];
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
};
exports.AnalyticsService = AnalyticsService;
exports.AnalyticsService = AnalyticsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(project_entity_1.Project)),
    __param(1, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AnalyticsService);
//# sourceMappingURL=analytics.service.js.map