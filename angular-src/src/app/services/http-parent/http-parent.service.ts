import { Injectable } from '@angular/core';
import { Http, Headers, Response } from '@angular/http';
import 'rxjs/add/operator/map';

@Injectable()
export class HttpParentService {

  constructor(private http: Http) { }

  getRequest(url: string, headers?: Headers) {
    return this.http.get(url, { headers: headers });
  }

  getToken(): string | null {
    const storedToken = localStorage.getItem("id_token");
    return storedToken;
  }
}
