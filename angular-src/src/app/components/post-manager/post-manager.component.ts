import { Component, OnInit } from '@angular/core';
import { posts } from "../../mockData/mockPosts";
import { User } from 'app/model/domain/user/User';
import { UserService } from '../../services/user-service/user-service';
import { PostService } from '../../services/post-service/post-service';
import { FlashMessagesService } from 'angular2-flash-messages';
import { AddPostDTO } from '../../model/dto/AddPostDTO';
import { Post } from '../../model/domain/post/Post';
import { Router } from '@angular/router';

@Component({
  selector: 'app-post-manager',
  templateUrl: './post-manager.component.html',
  styleUrls: ['./post-manager.component.css']
})
export class PostManagerComponent implements OnInit {

  showAddPostModal = false;
  user: User;

  constructor(private userService: UserService, private postService: PostService, private fMessage: FlashMessagesService, private router: Router) {
    this.user = this.userService.user;
  }

  ngOnInit() {
    this.getPosts();
  }

  addPostClicked() {
    this.showAddPostModal = true;
  }

  uploadEvent(addPostDTO: AddPostDTO) {
    this.postService.addPost(addPostDTO).subscribe((res) => {
      this.showAddPostModal = false;
      if(res.success){
        this.fMessage.show(res.msg, { cssClass: 'alert-primary', timeout: 3000 });
        this.getPosts();
      }else {
        this.fMessage.show(res.msg, { cssClass: 'alert-danger', timeout: 3000 });
      }
    }, (error) => {
      this.fMessage.show(error, { cssClass: 'alert-danger', timeout: 3000 });
    });
  }

  getPosts() {
    this.postService.getPostsByUserId(this.user.id).subscribe((posts: Post[]) => {
      this.user.posts = posts;
    }, (error: Response) => {
      this.fMessage.show(error.statusText, { cssClass: 'alert-danger', timeout: 3000 })
    });
  }
}
