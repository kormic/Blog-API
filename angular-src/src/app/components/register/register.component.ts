import { Component, OnInit } from '@angular/core';
import { ValidateService } from '../../services/index';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  name: String;
  username: String;
  email: string;
  password: String;

  constructor(public validate: ValidateService) { }

  ngOnInit() {
  }

  onRegisterSubmit() {
    const user = {
      name: this.name,
      username: this.username,
      email: this.email,
      password: this.password
    }
    if(!this.validate.validateUserOnRegister(user)) {
      console.log("WHAAT???");
      return false;
    }
    console.log(this.validate.validateEmail(user.email))
    if (!this.validate.validateEmail(user.email)) {
      console.log("Not valid email");
    } else {
      console.log("OK");
    }
  }

}
