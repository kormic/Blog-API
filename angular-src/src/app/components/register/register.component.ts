import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ValidateService, AuthService } from '../../services/index';
import { FlashMessagesService } from 'angular2-flash-messages';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  @ViewChild('fMessageElement') fMessageElement;

  name: String;
  username: String;
  email: string;
  password: String;
  confirmPassword: String;

  constructor(private router: Router, private validate: ValidateService, private authService: AuthService, private fMessage: FlashMessagesService) { }

  ngOnInit() {
  }

  onRegisterSubmit() {

    const user = {
      name: this.name,
      username: this.name,
      email: this.email,
      password: this.password
    }
    if (!this.validate.validateUserOnRegister(user)) {
      if (this.fMessageElement.messages.length === 0) {
        this.fMessage.show("Make sure you have filled out your name, email and password", { cssClass: 'alert-danger', timeout: 3000 });
      }
      return false;
    }

    if (!this.validate.validateEmail(user.email)) {
      if (this.fMessageElement.messages.length === 0) {
        this.fMessage.show("Not valid email", { cssClass: 'alert-danger', timeout: 3000 });
      }
      return false;
    }

    if (!this.validate.validateSamePassword(user.password, this.confirmPassword)) {
      if (this.fMessageElement.messages.length === 0) {
        this.fMessage.show("Please confirm your password", { cssClass: 'alert-danger', timeout: 3000 });
      }
    } else {
      this.authService.registerUser(user).subscribe(response => {
        console.log(response);
        if (response.success) {
          this.router.navigate(['/']);
        } else {
          if (this.fMessageElement.messages.length === 0) {
            this.fMessage.show(response.msg, { cssClass: 'alert-danger', timeout: 3000 });
          }
        }
      }, error => {
        this.fMessage.show(error, { cssClass: 'alert-danger', timeout: 3000 })
      })
    }
  }

}
