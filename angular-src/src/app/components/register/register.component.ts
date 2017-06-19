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
      this.fMessage.show("WHAAT???", { cssClass: 'alert-danger', timeout: 3000 });
      return false;
    }

    if (!this.validate.validateEmail(user.email)) {
      this.fMessage.show("Not valid email", { cssClass: 'alert-danger', timeout: 3000 });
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
