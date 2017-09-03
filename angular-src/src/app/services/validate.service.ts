import { Injectable } from '@angular/core';
import { User } from "../model/user";

@Injectable()
export class ValidateService {

  constructor() { }

  validateUserOnRegister(user: User) {
    console.log(user.last_name === undefined)
    if (user.first_name === undefined || user.last_name === undefined || user.email === undefined || user.password === undefined) {
      return false;
    }
    return true;
  }

  validateEmail(email) {
    var re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(email);
  }

  validateSamePassword(password, confirmPassword) {
    return password === confirmPassword;
  }

}
