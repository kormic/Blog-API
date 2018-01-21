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

  index = -1;
  user: User;
  text1: string = '<div>Hello World!</div><div>PrimeNG <b>Editor</b> Rocks</div><div><br></div>';

  constructor(private userService: UserService, private postService: PostService, private fMessage: FlashMessagesService) { 
    this.user = this.userService.user;
    this.postService.getPostsByUserId(this.user.id).subscribe((posts: Post[]) => {
      this.user.posts = posts;
    }, (error: Response) => {
      this.fMessage.show(error.statusText, { cssClass: 'alert-danger', timeout: 3000 })
    });
  }

  ngOnInit() {
  }

  addPostClicked() {
    this.index = 0;
    setTimeout(() => {
      window.scrollTo(0,700);
    },250)
  }

  onTabClose(event) {
    this.index = -1;
  }
}
