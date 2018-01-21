import { Injectable, isDevMode } from '@angular/core';
import 'rxjs/add/operator/map';
import { ServerInfo } from '../../shared/serverInfo';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable()
export class HttpParentService {

  constructor(private http: HttpClient) { }

  getRequest(url: string, headers?: HttpHeaders) {
    if (isDevMode()) {
      return this.http.get("http://localhost:3000/" + url, { headers: headers });
    } else {
      return this.http.get(ServerInfo.url + url, { headers: headers });
    }
  }

  postRequest(url: string, body: any, headers?: HttpHeaders) {
    if (isDevMode()) {
      return this.http.post("http://localhost:3000/" + url, body, { headers: headers });
    } else {
      return this.http.post(ServerInfo.url + url, body, { headers: headers });
    }
  }

  getToken(): string | null {
    const storedToken = localStorage.getItem("id_token");
    return storedToken;
  }
}
