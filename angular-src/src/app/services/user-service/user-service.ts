import { Injectable, isDevMode } from '@angular/core';
import { HttpParentService } from '../../services/http-parent/http-parent.service';
import 'rxjs/add/operator/map';
import { User } from '../../model/index';
import { Observable } from 'rxjs/Observable';
import { HttpHeaders } from '@angular/common/http';
import { ProfileResponseDTO } from '../../model/dto/ProfileResponseDTO';
import { RegisterResponseDTO } from '../../model/dto/RegisterResponseDTO';

@Injectable()
export class UserService {

  user: User;
  headers: HttpHeaders;

  constructor(private httpParent: HttpParentService) {
    this.headers = new HttpHeaders({'Content-Type':'application/json'});
    this.restoreUserFromLocalStorage();
  }

  registerUser(user): Observable<RegisterResponseDTO> {
    if (isDevMode()) {
      return this.httpParent.postRequest("users/register", user, this.headers).map(res => <RegisterResponseDTO>res);
    } else {
      return this.httpParent.postRequest("users/register", user, this.headers).map(res => <RegisterResponseDTO>res);
    }
  }

  storeUser(user: User) {
    localStorage.setItem('user', JSON.stringify(user));
    this.user = <User>user;
  }

  restoreUserFromLocalStorage() {
    let storedUser = JSON.parse(localStorage.getItem('user'));
    if(storedUser) {
      this.user = <User>storedUser;
    }
  }

  getUserProfile(credentials: Credentials): Observable<User> {

    let authToken = this.httpParent.getToken();
    let headers: HttpHeaders = new HttpHeaders({'Authorization': authToken});

    let body = {
      username: credentials.username,
      password: credentials.password
    }

    return this.httpParent.getRequest("users/profile", headers).map(res => (<ProfileResponseDTO>res).user);
  }

  getUserByPostId(postId: number): Observable<User> {
    return this.httpParent.getRequest("users/byPostId/" + postId).map(res => (<ProfileResponseDTO>res).user);
  }

  setProfileImageUrl(imageUrl: string): Observable<any> {
    let authToken = this.httpParent.getToken();
    let headers: HttpHeaders = new HttpHeaders({'Authorization': authToken});

    let body = {
        "profileImageUrl": imageUrl
    }

    return this.httpParent.postRequest("users/uploadProfileImageUrl", body, headers);
  }

  uploadProfileImage(file): Observable<any> {
    let authToken = this.httpParent.getToken();
    let headers: HttpHeaders = new HttpHeaders({'Authorization': authToken});
    let formData = new FormData();
    formData.append('userFile', file, file.name)
    return this.httpParent.postRequest("users/uploadImage", formData, headers);
  }

  sendEmail(email: string): Observable<{ success: boolean }> {
    return <Observable<{ success: boolean }>>this.httpParent.postRequest("users/sendEmail", { email });
  }

  resetPassword(resetToken: string, password: string): Observable<{ success: boolean }> {
    const headers: HttpHeaders = new HttpHeaders({'Authorization': "JWT " + resetToken});
    return <Observable<{ success: boolean }>>this.httpParent.postRequest("users/resetPassword", { newPassword: password }, headers);
  }
}

interface Credentials {
  username: String,
  password: String
}
