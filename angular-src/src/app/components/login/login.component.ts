import { UserService } from '../../services/user-service/user-service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/index';
import { FlashMessagesService } from 'angular2-flash-messages';
import { User } from 'app/model/domain/user/User';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  username: String;
  email: string;
  password: String;

  constructor(private router: Router,
    private authService: AuthService,
    private userService: UserService,
    private fMessage: FlashMessagesService) { }

  ngOnInit() {
  }

  onLoginSubmit() {
    const body = {
      username: this.username,
      password: this.password
    }
    this.authService.loginUser(body).subscribe((response) => {
      if (response.success) {
        this.authService.storeToken(response.token);
        this.userService.getUserProfile(body).subscribe(response => {
          console.log(response);
          this.userService.storeUser(<User>response['user']);
          this.router.navigate(['/']);
        });
      } else {
        this.fMessage.show(response.msg, { cssClass: 'alert-danger', timeout: 3000 });
      }
    });
  }

}
