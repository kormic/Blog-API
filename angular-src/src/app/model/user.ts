import { Role } from '../mockData/roles';
export class User {

    constructor(public first_name: string, public last_name: string, public email: string, public username: string, public password: string, public address: string, public job_desc: string, public mobile: number, public role: Role) {}

  static toModel(userJson: Object): User {
    return new User(userJson['first_name'], userJson['last_name'], userJson['emai'], userJson['username'], userJson['password'], userJson['address'], userJson['job_desc'], userJson['mobile'], userJson['role']);
  }

}
