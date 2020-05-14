import { Component, OnInit } from '@angular/core';
import { LoaderService } from 'app/modules/loader/services/loader.service';
import { UserService, AuthService } from 'app/services';
import { FlashMessagesService } from 'angular2-flash-messages';
import { Observable } from 'rxjs/Observable';

@Component({
  selector: 'app-forgot',
  templateUrl: './forgot.component.html',
  styleUrls: ['./forgot.component.css']
})
export class ForgotComponent implements OnInit {

  $loading: Observable<boolean>;
  email: string;

  constructor(
    private loaderService: LoaderService,
    private userService: UserService,
    private fMessage: FlashMessagesService,
    private authService: AuthService
  ) { }

  ngOnInit() {
    this.$loading = this.loaderService.getLoaderVisibility();
  }

  onSubmit() {
    if (!this.authService.isLoggedIn()) {
      this.loaderService.setLoaderVisibility(true);
      this.userService.sendEmail(this.email).subscribe(response => {
        this.loaderService.setLoaderVisibility(false);
        if (response.success) {
          this.fMessage.show(`
          An email has been sent to your account. 
          Please open it for further instructions. You have 5 minutes to complete this proccess...
          `,
          { cssClass: 'alert-warning', timeout: 5000 });
        } else {
          this.fMessage
            .show(`This email is not associated with a user. Please try a different email.`,
            { cssClass: 'alert-danger', timeout: 5000 });
        }
      });
    };
  }
}
