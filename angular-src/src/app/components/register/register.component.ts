import { Role } from '../../mockData/roles';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ValidateService, UserService } from '../../services/index';
import { FlashMessagesService } from 'angular2-flash-messages';
import { RegisterUserDTO } from '../../model/index';
import { FormGroup } from '@angular/forms';
import { RegisterForm } from './register.form';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  @ViewChild('fMessageElement') fMessageElement;
  registerForm: FormGroup;

  first_name: string;
  last_name: string;
  username: string;
  email: string;
  job_desc: string;
  address: string;
  mobile: number;
  password: string;
  confirmPassword: string;
  terms: boolean;
  
  constructor(private router: Router, private validate: ValidateService, private userService: UserService, private fMessage: FlashMessagesService, private registerFormBuilder: RegisterForm) { }

  ngOnInit() {
    this.registerForm = this.registerFormBuilder.form;
  }

  onRegisterSubmit() {

    const user: RegisterUserDTO = {
      first_name: this.registerForm.get('firstNameControl').value,
      last_name: this.registerForm.get('lastNameControl').value,
      email: this.registerForm.get('emailControl').value,
      username: this.registerForm.get('userNameControl').value,
      password: this.registerForm.get('passwordControl').value,
      job_desc: this.registerForm.get('jobDescriptionControl').value,
      address: this.registerForm.get('addressControl').value,
      mobile: this.registerForm.get('mobilePhoneControl').value
    }
    // new User(this.first_name,this.last_name,this.email,this.username,this.password,this.address,this.job_desc,this.mobile, Role.Human, [], [], []);

    // if (!this.validate.validateUserOnRegister(user)) {
    //   if (this.fMessageElement.messages.length === 0) {
    //     this.fMessage.show("Make sure you have filled out your name, lastname, email and password", { cssClass: 'alert-danger', timeout: 3000 });
    //   }
    //   return false;
    // }

    // if (!this.validate.validateEmail(user.email)) {
    //   if (this.fMessageElement.messages.length === 0) {
    //     this.fMessage.show("Not valid email", { cssClass: 'alert-danger', timeout: 3000 });
    //   }
    //   return false;
    // }

    // if (!this.validate.validateSamePassword(user.password, this.confirmPassword)) {
    //   if (this.fMessageElement.messages.length === 0) {
    //     this.fMessage.show("Please confirm your password", { cssClass: 'alert-danger', timeout: 3000 });
    //   }
    // } else {
      this.userService.registerUser(user).subscribe(response => {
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
    // }
  }

}
