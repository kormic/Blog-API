import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { FlashMessagesService } from 'angular2-flash-messages';
import { User } from 'app/model/domain/user/User';
import { Observable } from 'rxjs/Observable';
import { LoaderService } from 'app/modules/loader/services/loader.service';
import { AuthService, UserService } from 'app/services';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  $loading: Observable<boolean>;
  username: string;
  email: string;
  password: String;

  constructor(
    private router: Router,
    private loaderService: LoaderService,
    private authService: AuthService,
    private userService: UserService,
    private fMessage: FlashMessagesService
  ) { }

  ngOnInit() {
    this.$loading = this.loaderService.getLoaderVisibility();
  }

  onLoginSubmit() {
    const body = {
      username: this.username,
      password: this.password
    }
    this.authService.loginUser(body).subscribe((response) => {
      if (response.success) {
        this.authService.storeToken(response.token);
        this.userService.getUserProfile(body).subscribe(user => {
          this.userService.storeUser(<User>user);
          this.router.navigate(['/']);
        });
      } else {
        this.fMessage.show(response['msg'], { cssClass: 'alert-danger', timeout: 3000 });
      }
    });
  }

}
