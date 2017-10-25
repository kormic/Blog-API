import { Role } from '../../mockData/roles';

export class User {

  constructor(public first_name: string, public last_name: string, public email: string, public username: string, public password: string, public address: string, public job_desc: string, public mobile: number, public role: Role, public favorites:number[], public posts: number[], public friends: number[]) {}

  static toModel(userJson: Object): User {
    return new User(userJson['first_name'], userJson['last_name'], userJson['email'], userJson['username'], userJson['password'], userJson['address'], userJson['job_desc'], userJson['mobile'], userJson['role'], userJson['favorites'], userJson['posts'], userJson['friends']);
  }

}
