import { Injectable, isDevMode } from '@angular/core';
import 'rxjs/add/operator/map';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { LoaderService } from '../../modules/loader/services/loader.service';
import { finalize } from 'rxjs/operators';
import { environment } from 'environments/environment';

@Injectable()
export class HttpParentService {

  constructor(private http: HttpClient, private loaderService: LoaderService) { }

  getRequest(url: string, headers?: HttpHeaders) {
    return this.http.get(environment.url + url, { headers: headers });
  }

  postRequest(url: string, body: any, headers?: HttpHeaders) {
      return this.http.post(environment.url + url, body, { headers: headers });
  }

  getToken(): string | null {
    const storedToken = localStorage.getItem("id_token");
    return storedToken;
  }
}
