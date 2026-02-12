import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project, ProjectStatus, Priority } from '../entities/project.entity';
import { User, Role } from '../entities/user.entity';
import { CreateProjectDto, UpdateProjectDto } from './dto/project.dto';

@Injectable()
export class ProjectsService {
  constructor(
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(userId: string, createProjectDto: CreateProjectDto): Promise<Project> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    const project = this.projectRepository.create({
      ...createProjectDto,
      ownerId: userId,
      status: createProjectDto.status || ProjectStatus.Planning,
      priority: createProjectDto.priority || Priority.Medium,
    });

    return await this.projectRepository.save(project);
  }

  async findAll(userId: string): Promise<Project[]> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    if (user.role === Role.Admin) {
      return await this.projectRepository.find({
        relations: ['owner', 'tasks'],
      });
    }

    return await this.projectRepository.find({
      where: { ownerId: userId },
      relations: ['owner', 'tasks'],
    });
  }

  async findOne(id: string, userId: string): Promise<Project> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    const project = await this.projectRepository.findOne({
      where: { id },
      relations: ['owner', 'tasks'],
    });

    if (!project) {
      throw new NotFoundException('项目不存在');
    }

    if (user.role !== Role.Admin && project.ownerId !== userId) {
      throw new ForbiddenException('无权访问此项目');
    }

    return project;
  }

  async update(id: string, userId: string, updateProjectDto: UpdateProjectDto): Promise<Project> {
    const project = await this.findOne(id, userId);
    Object.assign(project, updateProjectDto);
    return await this.projectRepository.save(project);
  }

  async remove(id: string, userId: string): Promise<void> {
    const project = await this.findOne(id, userId);
    await this.projectRepository.remove(project);
  }

  async getProjectStats(userId: string) {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    const projects = await this.findAll(userId);

    return {
      total: projects.length,
      byStatus: {
        planning: projects.filter(p => p.status === ProjectStatus.Planning).length,
        active: projects.filter(p => p.status === ProjectStatus.Active).length,
        onHold: projects.filter(p => p.status === ProjectStatus.OnHold).length,
        completed: projects.filter(p => p.status === ProjectStatus.Completed).length,
        cancelled: projects.filter(p => p.status === ProjectStatus.Cancelled).length,
      },
      byPriority: {
        low: projects.filter(p => p.priority === Priority.Low).length,
        medium: projects.filter(p => p.priority === Priority.Medium).length,
        high: projects.filter(p => p.priority === Priority.High).length,
        critical: projects.filter(p => p.priority === Priority.Critical).length,
      },
    };
  }
}
