import { Injectable, isDevMode } from '@angular/core';
import 'rxjs/add/operator/map';
import { ServerInfo } from '../../shared/serverInfo';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { LoaderService } from '../../modules/loader/services/loader.service';
import { finalize } from 'rxjs/operators';

@Injectable()
export class HttpParentService {

  constructor(private http: HttpClient, private loaderService: LoaderService) { }

  getRequest(url: string, headers?: HttpHeaders) {
    this.loaderService.setLoaderVisibility(true);
    if (isDevMode()) {
      return this.http.get(ServerInfo.devUrl + url, { headers: headers }).pipe(finalize(() => this.loaderService.setLoaderVisibility(false)));
    } else {
      return this.http.get(ServerInfo.url + url, { headers: headers }).pipe(finalize(() => this.loaderService.setLoaderVisibility(false)));
    }
  }

  postRequest(url: string, body: any, headers?: HttpHeaders) {
    this.loaderService.setLoaderVisibility(true);
    if (isDevMode()) {
      return this.http.post(ServerInfo.devUrl + url, body, { headers: headers }).pipe(finalize(() => this.loaderService.setLoaderVisibility(false)));
    } else {
      return this.http.post(ServerInfo.url + url, body, { headers: headers }).pipe(finalize(() => this.loaderService.setLoaderVisibility(false)));
    }
  }

  getToken(): string | null {
    const storedToken = localStorage.getItem("id_token");
    return storedToken;
  }
}
