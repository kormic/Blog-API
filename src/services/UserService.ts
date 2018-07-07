import UserRepository from '../repositories/UserRepository';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';
import User from '../models/domain/User';
import IUserService from '../interfaces/IUserService';
import IUserRepository from '../interfaces/IUserRepository';
import * as bcrypt from 'bcryptjs';
import RegisterUserDTO from '../models/dto/RegisterUserDTO';

class UserService implements IUserService {
    
    private userRepository: IUserRepository;

    constructor(userRepository: IUserRepository) {
        this.userRepository = userRepository;
    }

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