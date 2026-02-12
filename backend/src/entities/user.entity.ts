import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from './base.entity';
import { Project } from './project.entity';

export enum Role {
  Admin = 'admin',
  ProjectManager = 'project_manager',
  TeamMember = 'team_member',
}

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'last_name' })
  lastName: string;

  @Column({ type: 'enum', enum: Role, default: Role.TeamMember })
  role: Role;

  @Column({ default: true })
  isActive: boolean;

  @OneToMany(() => Project, project => project.owner)
  projects: Project[];
}
