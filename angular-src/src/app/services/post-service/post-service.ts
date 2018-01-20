import { Injectable } from '@angular/core';
import { HttpParentService } from '../../services/http-parent/http-parent.service';
import { HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';

import { Post } from '../../model/domain/post/Post';
import { PostResponseDTO } from '../../model/dto/PostResponseDTO';
@Injectable()
export class PostService {
    
    posts: Post[] = [];
    headers: HttpHeaders;

    constructor(private httpParent: HttpParentService) {
      this.headers = new HttpHeaders({"Content-Type": "application/json"});
    }

    getPostsByUserId(userId: number): Observable<Post[]> {
      let authToken = this.httpParent.getToken();
      let headers = new HttpHeaders({"Authorization": authToken});
      return this.httpParent.getRequest(`posts/${userId}`, headers).map(res => <Post[]>(<PostResponseDTO>res).posts);
    }
}