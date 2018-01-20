import { Component, OnInit } from '@angular/core';
import { posts } from "../../mockData/mockPosts";
import { User } from 'app/model/domain/user/User';
import { UserService } from '../../services/user-service/user-service';
import { PostService } from '../../services/post-service/post-service';
import { FlashMessagesService } from 'angular2-flash-messages';
import { Post } from 'app/model/domain/post/Post';

@Component({
  selector: 'app-post-manager',
  templateUrl: './post-manager.component.html',
  styleUrls: ['./post-manager.component.css']
})
export class PostManagerComponent implements OnInit {

  user: User;

  constructor(private userService: UserService, private postService: PostService, private fMessage: FlashMessagesService) { 
    this.user = this.userService.user;
    this.postService.getPostsByUserId(this.user.id).subscribe((posts: Post[]) => {
      console.log(posts);
      this.user.posts = posts;
    }, (error: Response) => {
      this.fMessage.show(error.statusText, { cssClass: 'alert-danger', timeout: 3000 })
    });
  }

  ngOnInit() {
  }

}
