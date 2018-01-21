import { ServerInfo } from '../../shared/serverInfo';
import { Injectable, isDevMode } from '@angular/core';
import 'rxjs/add/operator/map';
import { tokenNotExpired } from 'angular2-jwt';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';
import { LoginResponseDTO } from '../../model/dto/LoginResponseDTO';

@Injectable()
export class AuthService {

  authToken: any;
  headers: HttpHeaders;

  constructor(private http: HttpClient) {
    this.headers = new HttpHeaders({"Content-Type": "application/json"});
  }

  loginUser(credentials): Observable<LoginResponseDTO> {
    let body = {
      username: credentials.username,
      password: credentials.password
    }

    if (isDevMode()) {
      return this.http.post("http://localhost:3000/users/authenticate", body, { headers: this.headers }).map(res => <LoginResponseDTO>res);
    } else {
      return this.http.post(ServerInfo.url + "users/authenticate", body, { headers: this.headers }).map(res => <LoginResponseDTO>res);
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
