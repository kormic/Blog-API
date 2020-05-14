import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { Router, ActivatedRoute } from '@angular/router';
import { LoaderService } from 'app/modules/loader/services/loader.service';
import { AuthService, UserService } from 'app/services';
import { FlashMessagesService } from 'angular2-flash-messages';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.css']
})
export class ResetPasswordComponent implements OnInit {

  $loading: Observable<boolean>;
  password: string;
  private token: string;

  constructor(
    private router: Router,
    private loaderService: LoaderService,
    private route: ActivatedRoute,
    private userService: UserService,
    private authService: AuthService,
    private fMessage: FlashMessagesService
  ) { }

  ngOnInit() {
    this.route.params.subscribe(params => {
      this.token = params.token
    })
  }

  onSubmit() {
    if (!this.authService.isLoggedIn()) {
      this.loaderService.setLoaderVisibility(true);
      this.userService.resetPassword(this.token, this.password).subscribe(response => {
        this.loaderService.setLoaderVisibility(false);
        if(response.success) {
          this.router.navigate(['login']);
        } else {
          this.fMessage.show(`Updating the password went wrong. Please try again...`, { cssClass: 'alert-danger', timeout: 5000 });
        }
      });
    }
  }
}
