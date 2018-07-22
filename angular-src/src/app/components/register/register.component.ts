import { Role } from '../../mockData/roles';
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { ValidateService, UserService } from '../../services/index';
import { FlashMessagesService } from 'angular2-flash-messages';
import { RegisterUserDTO } from '../../model/index';
import { FormGroup } from '@angular/forms';
import { RegisterForm } from './register.form';
import { LoaderService } from '../../modules/loader/services/loader.service';
import { Observable } from 'rxjs/Observable';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent implements OnInit {

  $loading: Observable<boolean>;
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

  constructor(private router: Router, private loaderService: LoaderService, private validate: ValidateService, private userService: UserService, private fMessage: FlashMessagesService, private registerFormBuilder: RegisterForm) { }

  ngOnInit() {
    this.$loading = this.loaderService.getLoaderVisibility();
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
  }

}
