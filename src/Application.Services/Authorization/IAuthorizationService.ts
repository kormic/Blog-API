import User from '../../Domain/Models/User/User';

interface IAuthorizationService {
  getCanAddPost(user: User): boolean;
}

export default IAuthorizationService;
