import { injectable, inject } from 'inversify';
import TYPES from '../../Helpers/DI/Types';

import { genSalt, hash, compare } from 'bcryptjs';

import IUserService from './IUserService';
import IUserRepository from '../../DataAccess/Sql/Repositories/User/IUserRepository';

import User from '../../Domain/Models/User/User';
import RegisterUserDTO from '../../Domain/Dtos/User/RegisterUserDTO';
import { QueryResponse } from '../../Domain/Dtos/QueryResponse';

@injectable()
class UserService implements IUserService {
    
    constructor(@inject(TYPES.IUserRepository) private userRepository: IUserRepository) { }

    public getAll(): Promise<User[]> {
        return this.userRepository.getAll();
    }

    public getById(id: number): Promise<User> {
        return this.userRepository.getById(id);
    }

    public getByUsername(username: string): Promise<User> {
        return this.userRepository.getByUsername(username);
    }

    public getByEmail(email: string): Promise<User> {
        return this.userRepository.getByEmail(email);
    }

    public getUserByPostId(postId: number): Promise<User> {
        return this.userRepository.getUserByPostId(postId);
    }

    // TODO: Test this function
    public async insertUser(user: RegisterUserDTO): Promise<QueryResponse> {
        const salt = await genSalt(10);
        const hashKey = await hash(user.password, salt);
        user.password = hashKey;

        const insertResult = await this.userRepository.insertUser(user);

        return insertResult;
    }

    public setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean> {
        return this.userRepository.setProfileImageUrl(userId, profileImageUrl);
    }

    public setConfirmedEmail(userId: number, confirmed: boolean): Promise<boolean> {
        return this.userRepository.setConfirmedEmail(userId, confirmed);
    }

    public async comparePassword(candidatePassword: string, hash: string): Promise<any> {
        const isMatch = await compare(candidatePassword, hash);

        return isMatch;
    }

    public updatePassword(userId: number, newPassword: string): Promise<boolean> {
        return this.userRepository.updatePassword(userId, newPassword);
    }
}

export default UserService;