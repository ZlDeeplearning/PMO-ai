import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Task, TaskStatus } from '../entities/task.entity';
import { Project } from '../entities/project.entity';
import { User, Role } from '../entities/user.entity';
import { CreateTaskDto, UpdateTaskDto } from './dto/task.dto';

@Injectable()
export class TasksService {
  constructor(
    @InjectRepository(Task)
    private taskRepository: Repository<Task>,
    @InjectRepository(Project)
    private projectRepository: Repository<Project>,
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  async create(userId: string, createTaskDto: CreateTaskDto): Promise<Task> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    const project = await this.projectRepository.findOne({ 
      where: { id: createTaskDto.projectId } 
    });

    if (!project) {
      throw new NotFoundException('项目不存在');
    }

    if (user.role !== Role.Admin && project.ownerId !== userId) {
      throw new ForbiddenException('无权在此项目中创建任务');
    }

    const task = this.taskRepository.create({
      ...createTaskDto,
      status: createTaskDto.status || TaskStatus.NotStarted,
    });

    return await this.taskRepository.save(task);
  }

  async findAll(projectId?: string): Promise<Task[]> {
    if (projectId) {
      return await this.taskRepository.find({
        where: { projectId },
        relations: ['project'],
      });
    }
    return await this.taskRepository.find({ relations: ['project'] });
  }

  async findOne(id: string, userId: string): Promise<Task> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    const task = await this.taskRepository.findOne({
      where: { id },
      relations: ['project'],
    });

    if (!task) {
      throw new NotFoundException('任务不存在');
    }

    if (user.role !== Role.Admin && task.project.ownerId !== userId) {
      throw new ForbiddenException('无权访问此任务');
    }

    return task;
  }

  async update(id: string, userId: string, updateTaskDto: UpdateTaskDto): Promise<Task> {
    const task = await this.findOne(id, userId);
    Object.assign(task, updateTaskDto);
    return await this.taskRepository.save(task);
  }

  async remove(id: string, userId: string): Promise<void> {
    const task = await this.findOne(id, userId);
    await this.taskRepository.remove(task);
  }

  async updateStatus(id: string, userId: string, status: TaskStatus): Promise<Task> {
    const task = await this.findOne(id, userId);
    task.status = status;
    return await this.taskRepository.save(task);
  }

  async getProjectTasks(projectId: string, userId: string): Promise<Task[]> {
    const user = await this.userRepository.findOne({ where: { id: userId } });
    
    if (!user) {
      throw new NotFoundException('用户不存在');
    }

    const project = await this.projectRepository.findOne({ where: { id: projectId } });

    if (!project) {
      throw new NotFoundException('项目不存在');
    }

    if (user.role !== Role.Admin && project.ownerId !== userId) {
      throw new ForbiddenException('无权访问此项目');
    }

    return await this.taskRepository.find({
      where: { projectId },
      relations: ['project'],
    });
  }
}
