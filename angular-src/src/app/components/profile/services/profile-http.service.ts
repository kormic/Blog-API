import { AuthService } from '../../../services/auth.service';
import { HttpParentService } from '../../../services/http-parent/http-parent.service';
import { Headers } from '@angular/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';

@Injectable()
export class ProfileHttpService {

  constructor(
    private httpParent: HttpParentService,
    private authService: AuthService
  ) { }

  getProfile(): Observable<Object | null> {
    
    let headers: Headers = new Headers();
    let authToken = this.httpParent.getToken();

    headers.append("Authorization", authToken);

    if(this.authService.isLoggedIn() && this.authService.user){
      
      let body = {
        username: this.authService.user.username,
        password: this.authService.user.password
      }
  
      return this.httpParent.getRequest("http://localhost:3000/users/profile", headers ).map(res => res.json());
    }else {
      return new BehaviorSubject(null);
    }
    
  }
}
