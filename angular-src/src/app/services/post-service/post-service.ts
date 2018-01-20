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
      return this.httpParent.getRequest(`posts/${userId}`).map(res => res.json());
    }
}