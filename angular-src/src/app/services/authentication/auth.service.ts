import { ServerInfo } from '../../shared/serverInfo';
import { Injectable, isDevMode } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import 'rxjs/add/operator/map';
import { tokenNotExpired } from 'angular2-jwt';

@Injectable()
export class AuthService {

  authToken: any;
  headers: Headers;

  constructor(private http: Http) {
    this.headers = new Headers();
    this.headers.append('Content-Type', 'application/json');
  }

  loginUser(credentials) {
    let body = {
      username: credentials.username,
      password: credentials.password
    }

    if (isDevMode()) {
      return this.http.post("http://localhost:3000/users/authenticate", body, { headers: this.headers })
        .map(res => {
          return res.json()
        });
    } else {
      return this.http.post(ServerInfo.url + "users/authenticate", body, { headers: this.headers })
        .map(res => res.json());
    }
  }

  storeToken(token: string) {
    localStorage.setItem("id_token", token);
    this.authToken = token;
  }


  isLoggedIn(): boolean {
    return tokenNotExpired('id_token');
  }

  logoutUser() {
    this.authToken = null;
    localStorage.removeItem('user');
    localStorage.removeItem('id_token');
  }

}
