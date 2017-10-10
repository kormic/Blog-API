export class User {

  constructor(public first_name: string, public last_name: string, public email: string, public username: string, public password: string, public address: string, public mobile: number) {}

  static toModel(userJson: Object): User {
    return new User(userJson['first_name'], userJson['last_name'], userJson['emai'], userJson['username'], userJson['password'], userJson['address'], userJson['mobile']);
  }

}
