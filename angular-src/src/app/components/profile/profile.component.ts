import { AuthService } from '../../services/authentication/auth.service';
import { UserService } from '../../services/user-service/user-service';
import { ProfileHttpService } from './services/profile-http.service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css'],
  providers: [ProfileHttpService]
})
export class ProfileComponent implements OnInit {

  objectKeys = Object.keys;
  profile: {};

  constructor(private authService: AuthService, private userService: UserService) {
    this.userService.getProfile().subscribe(profile => {
      return this.profile = profile['user']
    });
  }

  ngOnInit() {
  }

}
