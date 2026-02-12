import { BaseEntity } from './base.entity';
import { Project } from './project.entity';
export declare enum Role {
    Admin = "admin",
    ProjectManager = "project_manager",
    TeamMember = "team_member"
}
export declare class User extends BaseEntity {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    role: Role;
    isActive: boolean;
    projects: Project[];
}
