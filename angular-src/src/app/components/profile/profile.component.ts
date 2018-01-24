import { Role } from '../../mockData/roles';
import { User } from '../../model/index';
import { AuthService } from '../../services/authentication/auth.service';
import { UserService } from '../../services/user-service/user-service';
import { Component, OnInit } from '@angular/core';
import { PostService } from 'app/services/post-service/post-service';
import { FlashMessagesService } from 'angular2-flash-messages';
import { Post } from 'app/model/domain/post/Post';
import { JumbotronService } from '../../services/jumbotron/jumbotron.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  Role = Role
  user: User;

  constructor(
    private authService: AuthService, 
    private userService: UserService, 
    private postService: PostService,
    private jubotronService: JumbotronService,
    private fMessage: FlashMessagesService
  ) {
    this.user = this.userService.user;
    this.postService.getPostsByUserId(this.user.id).subscribe((posts: Post[]) => {
      this.user.posts = posts;
    }, (error: Response) => {
      this.fMessage.show(error.statusText, { cssClass: 'alert-danger', timeout: 3000 })
    });
  }

  ngOnInit() {
    this.jubotronService.$showJumbotron.next(true);
  }

  ngOnDestroy() {
    this.jubotronService.$showJumbotron.next(false);
  }
}
