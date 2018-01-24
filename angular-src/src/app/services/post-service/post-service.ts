import { Injectable } from '@angular/core';
import { HttpParentService } from '../../services/http-parent/http-parent.service';
import { HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';

import { Post } from '../../model/domain/post/Post';
import { PostResponseDTO } from '../../model/dto/PostResponseDTO';
import { AddPostResponseDTO } from '../../model/dto/AddPostResponseDTO';
import { AddPostDTO } from '../../model/dto/AddPostDTO';

@Injectable()
export class PostService {
    
    posts: Post[] = [];
    headers: HttpHeaders;
    
    constructor(private httpParent: HttpParentService) {
      this.headers = new HttpHeaders({"Content-Type": "application/json"});
    }

    getPostByPostId(postId): Observable<Post> {
      return this.httpParent.getRequest(`posts/${postId}`).map(res => {
        console.log(res);
        return <Post>res['posts']});
    }

    getPostsByUserId(userId: number): Observable<Post[]> {
      let authToken = this.httpParent.getToken();
      let headers = new HttpHeaders({"Authorization": authToken});
      return this.httpParent.getRequest(`posts/user/${userId}`, headers).map(res => <Post[]>(<PostResponseDTO>res).posts);
    }

    addPost(post: AddPostDTO): Observable<AddPostResponseDTO> {
      let authToken = this.httpParent.getToken();
      let headers = new HttpHeaders({"Authorization": authToken});
      return this.httpParent.postRequest(`posts/add`, post, headers).map(res => <AddPostResponseDTO>res);
    }
}