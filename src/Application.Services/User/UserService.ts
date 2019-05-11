import { injectable, inject } from 'inversify';
import TYPES from '../../Helpers/DI/Types';

import * as bcrypt from 'bcryptjs';

import IUserService from './IUserService';
import IUserRepository from '../../DataAccess/Sql/Repositories/User/IUserRepository';

import User from '../../Domain/Models/User/User';
import RegisterUserDTO from '../../Domain/Dtos/User/RegisterUserDTO';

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

    public insertUser(user: RegisterUserDTO): Promise<any> {
        return bcrypt.genSalt(10)
            .then(salt => {
                return bcrypt.hash(user.password, salt);
            })
            .then(hash => {
                user.password = hash;
                return this.userRepository.insertUser(user);
            })
            .catch(err => {
                throw err;
            });
    }

    public setProfileImageUrl(userId: number, profileImageUrl: string): Promise<boolean> {
        return this.userRepository.setProfileImageUrl(userId, profileImageUrl);
    }

    //Implementation with callback instead promise
    // public insertUserCallback(user: User, callback) {
    //     bcrypt.genSalt(10, (err, salt) => {
    //         if (err) throw err;
    //         bcrypt.hash(user.password, salt, (err, hash) => {
    //             if (err) throw err;
    //             user.password = hash;
    //             this.userRepository.insertUser(user).then(result => {
    //                 callback(result);
    //             });
    //         });
    //     });
    // }

    public setConfirmedEmail(userId: number, confirmed: boolean): Promise<boolean> {
        return this.userRepository.setConfirmedEmail(userId, confirmed);
    }

    public comparePassword(candidatePassword: string, hash: string): Promise<any> {
        return bcrypt.compare(candidatePassword, hash).then(isMatch => {
            return isMatch
        }).catch(err => {
            throw err;
        });
    }
}

export default UserService;