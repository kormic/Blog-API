import { Injectable } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import 'rxjs/add/operator/map';
import { tokenNotExpired } from 'angular2-jwt';

@Injectable()
export class AuthService {

  authToken: any;
  user: any;
  headers: Headers;

  constructor(private http: Http) {
    this.headers = new Headers();
    this.headers.append('Content-Type', 'application/json');
  }

  registerUser(user) {
    return this.http.post("http://localhost:3000/users/register", user, { headers: this.headers })
      .map(res => res.json());
  }

  loginUser(credentials) {

    let body = {
      username: credentials.username,
      password: credentials.password
    }

    return this.http.post("http://localhost:3000/users/authenticate", body, { headers: this.headers })
      .map(res => res.json());
  }

  getProfile(credentials) {
    let headers = new Headers();

    this.loadToken();
    headers.append("Authorization", this.authToken);
    let body = {
      username: credentials.username,
      password: credentials.password
    }

    return this.http.get("http://localhost:3000/users/profile", { headers: headers })
      .map(res => res.json());
  }

  storeToken(token: string, user: {}) {
    localStorage.setItem("id_token", token);
    this.authToken = token;
    localStorage.setItem("user", JSON.stringify(user));
    this.user = user;
  }

  loadToken() {
    const storedToken = localStorage.getItem("id_token");
    this.authToken = storedToken;
  }

  isLoggedIn(): boolean {
    return tokenNotExpired("id_token");
  }

  logoutUser() {
    this.authToken = null;
    this.user = null;
    localStorage.clear();
  }

}
