import { Injectable } from '@angular/core';
import { HttpParentService } from '../../services/http-parent/http-parent.service';
import { HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs/Observable';
import 'rxjs/add/observable/throw';
import { catchError } from 'rxjs/operators';
import { map } from "rxjs/operators";

import { Post } from '../../model/domain/post/Post';
import { PostsResponseDTO } from '../../model/dto/PostsResponseDTO';
import { AddPostResponseDTO } from '../../model/dto/AddPostResponseDTO';
import { AddPostDTO } from '../../model/dto/AddPostDTO';
import { PostResponseDTO } from '../../model/dto/PostResponseDTO';
import { LikePostDTO } from '../../model/dto/LikePostDTO';
import { GeneralResponseDTO } from '../../model/dto/GeneralResponseDTO'; 
import { PostLikeStatusDTO } from '../../model/dto/PostLikeStatusDTO';
import { NumberOfLikesDTO } from '../../model/dto/NumberOfLikesDTO';

@Injectable()
export class PostService {
    
    posts: Post[] = [];
    headers: HttpHeaders;
    
    constructor(private httpParent: HttpParentService) {
      this.headers = new HttpHeaders({"Content-Type": "application/json"});
    }

    getAllPosts(): Observable<Post[]> {
      let authToken = this.httpParent.getToken();
      let headers = new HttpHeaders({"Authorization": authToken});
      return this.httpParent.getRequest(`posts`, headers).map(res => <Post[]>(<PostsResponseDTO>res).posts);
    }

    getPostsByCategory(categoryId:number, offset: number = 0, limit: number = 6): Observable<Post[]> {
      return this.httpParent.getRequest(`posts/category/${categoryId}?offset=${offset}?limit=${limit}`).map(res => <Post[]>(<PostsResponseDTO>res).posts);
    }

    getPostByPostId(postId): Observable<Post> {
      return this.httpParent.getRequest(`posts/${postId}`).map(res => <Post>(<PostResponseDTO>res).post);
    }

    getPostsByUserId(userId: number): Observable<Post[]> {
      let authToken = this.httpParent.getToken();
      let headers = new HttpHeaders({"Authorization": authToken});
      return this.httpParent.getRequest(`posts/user/${userId}`, headers).map(res => <Post[]>(<PostsResponseDTO>res).posts);
    }

    addPost(post: AddPostDTO): Observable<AddPostResponseDTO> {
      let authToken = this.httpParent.getToken();
      let headers = new HttpHeaders({"Authorization": authToken});
      return this.httpParent.postRequest(`posts/add`, post, headers).pipe(map(res => {
        return <AddPostResponseDTO>res
      }), catchError((errorResponse: HttpErrorResponse) => {
        return Observable.throw(errorResponse);
      }));
    }

    likePost(likePostDTO: LikePostDTO): Observable<GeneralResponseDTO> {
      let authToken = this.httpParent.getToken();
      let headers = new HttpHeaders({"Authorization": authToken});
      return this.httpParent.postRequest('posts/like', likePostDTO, headers).map(res => <GeneralResponseDTO>res);
    }

    getUserPostLikeStatus(postId: number): Observable<PostLikeStatusDTO> {
      let authToken = this.httpParent.getToken();
      let headers = new HttpHeaders({"Authorization": authToken});
      return this.httpParent.getRequest(`posts/like/${postId}`, headers).map(res => <PostLikeStatusDTO>res);
    }

    getNumberOfPostLikes(postId: number): Observable<NumberOfLikesDTO> {
      let authToken = this.httpParent.getToken();
      let headers = new HttpHeaders({"Authorization": authToken});
      return this.httpParent.getRequest(`posts/likes/${postId}`, headers).map(res => <NumberOfLikesDTO>res);
    }

    setPostCategory(postId: number, categoryId: number): Observable<GeneralResponseDTO> { 
      let authToken = this.httpParent.getToken(); 
      let headers = new HttpHeaders({"Authorization": authToken}); 
      let body = { 
        Post_id: postId, 
        Category_id: categoryId 
    } 
      return this.httpParent.postRequest(`categories/setToPost`, body).map(res => <GeneralResponseDTO>res); 
    } 
}
