import { User } from '../../entities/user.entity';
export declare class AuthResponseDto {
    user: User;
    accessToken: string;
    refreshToken: string;
}
