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

  constructor(private profileHttpService: ProfileHttpService) {

      this.profileHttpService.getProfile().subscribe(profile => {
        console.log(profile);
        return this.profile = profile['user']
      });
    
   }

  ngOnInit() {
  }

}
