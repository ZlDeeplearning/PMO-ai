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
exports.TasksService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const task_entity_1 = require("../entities/task.entity");
const project_entity_1 = require("../entities/project.entity");
const user_entity_1 = require("../entities/user.entity");
let TasksService = class TasksService {
    taskRepository;
    projectRepository;
    userRepository;
    constructor(taskRepository, projectRepository, userRepository) {
        this.taskRepository = taskRepository;
        this.projectRepository = projectRepository;
        this.userRepository = userRepository;
    }
    async create(userId, createTaskDto) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('用户不存在');
        }
        const project = await this.projectRepository.findOne({
            where: { id: createTaskDto.projectId }
        });
        if (!project) {
            throw new common_1.NotFoundException('项目不存在');
        }
        if (user.role !== user_entity_1.Role.Admin && project.ownerId !== userId) {
            throw new common_1.ForbiddenException('无权在此项目中创建任务');
        }
        const task = this.taskRepository.create({
            ...createTaskDto,
            status: createTaskDto.status || task_entity_1.TaskStatus.NotStarted,
        });
        return await this.taskRepository.save(task);
    }
    async findAll(projectId) {
        if (projectId) {
            return await this.taskRepository.find({
                where: { projectId },
                relations: ['project'],
            });
        }
        return await this.taskRepository.find({ relations: ['project'] });
    }
    async findOne(id, userId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('用户不存在');
        }
        const task = await this.taskRepository.findOne({
            where: { id },
            relations: ['project'],
        });
        if (!task) {
            throw new common_1.NotFoundException('任务不存在');
        }
        if (user.role !== user_entity_1.Role.Admin && task.project.ownerId !== userId) {
            throw new common_1.ForbiddenException('无权访问此任务');
        }
        return task;
    }
    async update(id, userId, updateTaskDto) {
        const task = await this.findOne(id, userId);
        Object.assign(task, updateTaskDto);
        return await this.taskRepository.save(task);
    }
    async remove(id, userId) {
        const task = await this.findOne(id, userId);
        await this.taskRepository.remove(task);
    }
    async updateStatus(id, userId, status) {
        const task = await this.findOne(id, userId);
        task.status = status;
        return await this.taskRepository.save(task);
    }
    async getProjectTasks(projectId, userId) {
        const user = await this.userRepository.findOne({ where: { id: userId } });
        if (!user) {
            throw new common_1.NotFoundException('用户不存在');
        }
        const project = await this.projectRepository.findOne({ where: { id: projectId } });
        if (!project) {
            throw new common_1.NotFoundException('项目不存在');
        }
        if (user.role !== user_entity_1.Role.Admin && project.ownerId !== userId) {
            throw new common_1.ForbiddenException('无权访问此项目');
        }
        return await this.taskRepository.find({
            where: { projectId },
            relations: ['project'],
        });
    }
};
exports.TasksService = TasksService;
exports.TasksService = TasksService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(task_entity_1.Task)),
    __param(1, (0, typeorm_1.InjectRepository)(project_entity_1.Project)),
    __param(2, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], TasksService);
//# sourceMappingURL=tasks.service.js.map