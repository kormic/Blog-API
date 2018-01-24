import { UserService } from '../../services/user-service/user-service';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/index';
import { FlashMessagesService } from 'angular2-flash-messages';
import { JumbotronService } from 'app/services/jumbotron/jumbotron.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  constructor(
    private router: Router,
    public authService: AuthService,
    private userService: UserService,
    private jumbotronService: JumbotronService,
    private fMessage: FlashMessagesService
  ) {
    if (this.authService.isLoggedIn && localStorage.getItem('user')) {
      this.userService.restoreUserFromLocalStorage();
    }
  }

  ngOnInit() {
  }

  onLogoutClick() {
    this.authService.logoutUser();
    this.router.navigate(["/"]);
  }

}
