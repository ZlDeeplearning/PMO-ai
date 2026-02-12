import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(registerDto: RegisterDto): Promise<any>;
    login(loginDto: LoginDto): Promise<any>;
    getCurrentUser(req: any): Promise<{
        id: string;
        email: string;
        firstName: string;
        lastName: string;
        role: import("../entities/user.entity").Role;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
