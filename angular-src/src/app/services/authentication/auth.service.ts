import { ServerInfo } from '../../shared/serverInfo';
import { User } from '../../model';
import { Injectable, isDevMode } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import 'rxjs/add/operator/map';
import { tokenNotExpired } from 'angular2-jwt';

@Injectable()
export class AuthService {

  authToken: any;
  user: User;
  headers: Headers;

  constructor(private http: Http) {
    this.headers = new Headers();
    this.headers.append('Content-Type', 'application/json');
    if (this.isLoggedIn && localStorage.getItem('user')) {
      this.user = User.toModel(JSON.parse(localStorage.getItem('user')));
    }
  }

  registerUser(user) {
    if (isDevMode()) {
      return this.http.post("http://localhost:3000/users/register", user, { headers: this.headers })
        .map(res => res.json());
    } else {
      return this.http.post(ServerInfo.url + "users/register", user, { headers: this.headers })
        .map(res => res.json());
    }
  }

  loginUser(credentials) {

    let body = {
      username: credentials.username,
      password: credentials.password
    }

    if (isDevMode()) {
      return this.http.post("http://localhost:3000/users/authenticate", body, { headers: this.headers })
        .map(res => {
          console.log(res.json());
          return res.json()
        });
    } else {
      return this.http.post(ServerInfo.url + "users/authenticate", body, { headers: this.headers })
        .map(res => res.json());
    }
  }

  storeToken(token: string, user: {}) {
    localStorage.setItem("id_token", token);
    this.authToken = token;
    localStorage.setItem('user', JSON.stringify(user));
    this.user = User.toModel(user);
  }


  isLoggedIn(): boolean {
    return tokenNotExpired('id_token');
  }

  logoutUser() {
    this.authToken = null;
    this.user = null;
    localStorage.removeItem('user');
    localStorage.removeItem('id_token');
  }

}
