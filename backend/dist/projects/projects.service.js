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
exports.ProjectsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const project_entity_1 = require("../entities/project.entity");
const user_entity_1 = require("../entities/user.entity");
let ProjectsService = class ProjectsService {
    projectRepository;
    userRepository;
    constructor(projectRepository, userRepository) {
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }
    async create(userId, createProjectDto) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('用户不存在');
        }
        const project = this.projectRepository.create({
            ...createProjectDto,
            ownerId: userId,
            status: createProjectDto.status || project_entity_1.ProjectStatus.Planning,
            priority: createProjectDto.priority || project_entity_1.Priority.Medium,
        });
        return await this.projectRepository.save(project);
    }
    async findAll(userId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('用户不存在');
        }
        if (user.role === user_entity_1.Role.Admin) {
            return await this.projectRepository.find({
                relations: ['owner', 'tasks'],
            });
        }
        return await this.projectRepository.find({
            where: { ownerId: userId },
            relations: ['owner', 'tasks'],
        });
    }
    async findOne(id, userId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('用户不存在');
        }
        const project = await this.projectRepository.findOne({
            where: { id },
            relations: ['owner', 'tasks'],
        });
        if (!project) {
            throw new common_1.NotFoundException('项目不存在');
        }
        if (user.role !== user_entity_1.Role.Admin && project.ownerId !== userId) {
            throw new common_1.ForbiddenException('无权访问此项目');
        }
        return project;
    }
    async update(id, userId, updateProjectDto) {
        const project = await this.findOne(id, userId);
        Object.assign(project, updateProjectDto);
        return await this.projectRepository.save(project);
    }
    async remove(id, userId) {
        const project = await this.findOne(id, userId);
        await this.projectRepository.remove(project);
    }
    async getProjectStats(userId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('用户不存在');
        }
        const projects = await this.findAll(userId);
        return {
            total: projects.length,
            byStatus: {
                planning: projects.filter(p => p.status === project_entity_1.ProjectStatus.Planning).length,
                active: projects.filter(p => p.status === project_entity_1.ProjectStatus.Active).length,
                onHold: projects.filter(p => p.status === project_entity_1.ProjectStatus.OnHold).length,
                completed: projects.filter(p => p.status === project_entity_1.ProjectStatus.Completed).length,
                cancelled: projects.filter(p => p.status === project_entity_1.ProjectStatus.Cancelled).length,
            },
            byPriority: {
                low: projects.filter(p => p.priority === project_entity_1.Priority.Low).length,
                medium: projects.filter(p => p.priority === project_entity_1.Priority.Medium).length,
                high: projects.filter(p => p.priority === project_entity_1.Priority.High).length,
                critical: projects.filter(p => p.priority === project_entity_1.Priority.Critical).length,
            },
        };
    }
};
exports.ProjectsService = ProjectsService;
exports.ProjectsService = ProjectsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(project_entity_1.Project)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], ProjectsService);
//# sourceMappingURL=projects.service.js.map