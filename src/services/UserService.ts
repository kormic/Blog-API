import UserRepository from '../repositories/UserRepository';
import IUnitOfWork from '../../config/unitOfWork/IUnitOfWork';

class UserService {
    private userRepository: UserRepository;
  
    constructor(uow: IUnitOfWork) {
        this.userRepository = new UserRepository(uow);
    }

    public getAll(): Promise<any[]> {
        return this.userRepository.getAll();
    }
}

export default UserService;