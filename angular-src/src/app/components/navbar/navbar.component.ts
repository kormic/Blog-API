import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/index';
import { FlashMessagesService } from 'angular2-flash-messages';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {

  constructor(private router: Router, public authService: AuthService, private fMessage: FlashMessagesService) {
    console.log(this.authService.user);
  }

  ngOnInit() {
  }

  onLogoutClick() {
    this.authService.logoutUser();
    // this.fMessage.show("You are logged out", { cssClass: 'alert-danger', timeout: 3000 });
    this.router.navigate(["/"]);
  }

}
