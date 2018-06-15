import User from "../models/domain/User";
import RegisterUserDTO from "../models/dto/RegisterUserDTO";

interface IUserService {

    getAll(): Promise<any>;
    getById(id: number): Promise<any>;
    getByUsername(username: string): Promise<any>;
    getByEmail(email: string): Promise<any>;
    getUserByPostId(postId: number): Promise<any>;
    insertUser(user: RegisterUserDTO): Promise<any>;
    setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean>;
    // insertUserCallback(user: User, callback: Function);
    setConfirmedEmail(userId: number, confirmed: boolean): Promise<boolean>;
    comparePassword(candidatePassword: string, hash: string): Promise<any>;
}

export default IUserService;