import { Injectable } from '@angular/core';
import { HttpParentService } from '../../services/http-parent/http-parent.service';
import { Headers } from '@angular/http'
import { Observable } from 'rxjs/Observable';

import { Post } from '../../model/domain/post/Post';

@Injectable()
export class PostService {
    
    posts: Post[] = [];
    headers: Headers;

    constructor(private httpParent: HttpParentService, ) {
      this.headers = new Headers();
      this.headers.append('Content-Type', 'application/json');
    }

    getPostsByUserId(userId: number): Observable<Post[]> {
      let authToken = this.httpParent.getToken();
      let headers = new Headers();
      headers.append("Authorization", authToken);
      return this.httpParent.getRequest(`posts/${userId}`, headers).map((res) => {
        return <Post[]>res.json().posts
      });
    }
}