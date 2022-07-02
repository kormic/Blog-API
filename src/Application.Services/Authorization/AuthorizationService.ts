import { injectable } from 'inversify';

import Role from '../../Domain/Models/Role/Role';
import IAuthorizationService from './IAuthorizationService';
import User from '../../Domain/Models/User/User';

@injectable()
export class AuthorizationService implements IAuthorizationService {
  getCanAddPost(user: User) {
    return user.role !== Role.Human;
  }
}
