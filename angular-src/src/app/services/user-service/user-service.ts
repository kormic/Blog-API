import { Injectable, isDevMode } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import 'rxjs/add/operator/map';
import { ServerInfo } from '../../shared/serverInfo';

@Injectable()
export class UserService {

  headers: Headers;

  constructor(private http: Http) { 
    this.headers = new Headers();
    this.headers.append('Content-Type', 'application/json');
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

}
