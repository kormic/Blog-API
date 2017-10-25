import { Role } from '../../mockData/roles';
import { User } from '../../model/index';
import { AuthService } from '../../services/authentication/auth.service';
import { UserService } from '../../services/user-service/user-service';
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  Role = Role
  user: User;

  constructor(private authService: AuthService, private userService: UserService) {
    this.user = this.userService.user;
  }

  ngOnInit() {
  }

}
