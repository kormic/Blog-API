import { Component, OnInit } from '@angular/core';
import { posts } from "../../mockData/mockPosts";
import { User } from 'app/model/domain/user/User';
import { UserService } from '../../services/user-service/user-service';
import { PostService } from '../../services/post-service/post-service';
import { FlashMessagesService } from 'angular2-flash-messages';
import { AddPostDTO } from '../../model/dto/AddPostDTO';
import { Post } from '../../model/domain/post/Post';

@Component({
  selector: 'app-post-manager',
  templateUrl: './post-manager.component.html',
  styleUrls: ['./post-manager.component.css']
})
export class PostManagerComponent implements OnInit {

  index = 0;
  user: User;
  postHtml: string= '';

  constructor(private userService: UserService, private postService: PostService, private fMessage: FlashMessagesService) { 
    this.user = this.userService.user;
    this.getPosts();
  }

  ngOnInit() {
  }

  addPostClicked() {
    if(this.postHtml != '') {
      let post: AddPostDTO = {
        title: "Post from the client",
        body: this.postHtml,
        short_body: this.postHtml.substring(0, 20),
        user_id: this.user.id
      }
      this.postService.addPost(post).subscribe((res) => {
        if(res.success){
          this.fMessage.show(res.msg, { cssClass: 'alert-primary', timeout: 3000 });
          this.getPosts();
        }else {
          this.fMessage.show(res.msg, { cssClass: 'alert-danger', timeout: 3000 });
        }
      }, (error) => {
        console.log(error);
      });
    }
  }

  onTabClose(event) {
    this.index = -1;
  }

  getPosts() {
    this.postService.getPostsByUserId(this.user.id).subscribe((posts: Post[]) => {
      this.user.posts = posts;
    }, (error: Response) => {
      this.fMessage.show(error.statusText, { cssClass: 'alert-danger', timeout: 3000 })
    });
  }
}
