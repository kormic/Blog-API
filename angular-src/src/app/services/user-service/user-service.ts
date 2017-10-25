import { Injectable, isDevMode } from '@angular/core';
import { HttpParentService } from '../../services/http-parent/http-parent.service';
import { Headers } from '@angular/http';
import 'rxjs/add/operator/map';
import { ServerInfo } from '../../shared/serverInfo';
import { User } from '../../model/index';
import { Observable } from 'rxjs/Observable';

@Injectable()
export class UserService {

  user: User;
  headers: Headers;

  constructor(private httpParent: HttpParentService, ) {
    this.headers = new Headers();
    this.headers.append('Content-Type', 'application/json');
    this.restoreUserFromLocalStorage();
  }

  registerUser(user) {
    if (isDevMode()) {
      return this.httpParent.postRequest("http://localhost:3000/users/register", user, this.headers)
        .map(res => res.json());
    } else {
      return this.httpParent.postRequest(ServerInfo.url + "users/register", user, this.headers)
        .map(res => res.json());
    }
  }

  storeUser(user: {}) {
    localStorage.setItem('user', JSON.stringify(user));
    this.user = User.toModel(user);
  }

  restoreUserFromLocalStorage() {
    let storedUser = JSON.parse(localStorage.getItem('user'));
    if(storedUser) {
      this.user = User.toModel(storedUser);
    }
  }

  getUserProfile(credentials: Credentials): Observable<Response> {

    let headers: Headers = new Headers();
    let authToken = this.httpParent.getToken();

    headers.append("Authorization", authToken);

    let body = {
      username: credentials.username,
      password: credentials.password
    }
    
    return this.httpParent.getRequest("users/profile", headers).map(res => res.json());
  }

}


interface Credentials {
  username: String,
  password: String
}