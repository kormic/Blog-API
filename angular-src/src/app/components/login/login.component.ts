import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/index';
import { FlashMessagesService } from 'angular2-flash-messages';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  username: String;
  email: string;
  password: String;

  constructor(private router: Router, private authService: AuthService, private fMessage: FlashMessagesService) { }

  ngOnInit() {
  }

  onLoginSubmit() {
    const body = {
      username: this.username,
      password: this.password
    }

    this.authService.loginUser(body).subscribe((response) => {
        if (response.success) {
          this.authService.storeToken(response.token, response.user)
          // this.fMessage.show(response.msg, { cssClass: 'alert-success', timeout: 3000 });
          this.router.navigate(['/']);
        } else {
          this.fMessage.show(response.msg, { cssClass: 'alert-danger', timeout: 3000 });
        }
    })
  }

}
