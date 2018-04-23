import User from "../models/domain/User";
import RegisterUserDTO from "../models/dto/RegisterUserDTO";

interface IUserRepository {
    getAll(): Promise<any>;
    getById(id: number): Promise<any>;
    getByUsername(username: string): Promise<any>;
    getByEmail(email: string): Promise<any>;
    getUserByPostId(postId: number): Promise<any>;
    insertUser(user: RegisterUserDTO): Promise<any>;
    setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean>;
}

export default IUserRepository;