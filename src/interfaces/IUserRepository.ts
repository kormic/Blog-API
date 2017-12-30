import User from "../models/domain/user";
import RegisterUserDTO from "../models/dto/RegisterUserDTO";

interface IUserRepository {
    getAll(): Promise<any>;
    getById(id: number): Promise<any>;
    getByUsername(username: string): Promise<any>;
    getByEmail(email: string): Promise<any>;
    insertUser(user: RegisterUserDTO): Promise<any>;
}

export default IUserRepository;