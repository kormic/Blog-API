import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Post } from '../../model/domain/post/Post';
import { PostService } from '../../services/post-service/post-service';
import { UserService } from '../../services/user-service/user-service';
import { User } from '../../model/domain/user/User';
import { ServerInfo } from '../../shared/serverInfo';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent implements OnInit {

  ServerInfo = ServerInfo;
  selectedPost: Post
  user: User;
  constructor(
    private route: ActivatedRoute, 
    private postService: PostService,
    private userService: UserService,
  ) { 
    this.user = this.userService.user;
    route.params.subscribe(params => this.postService.getPostByPostId(params.id).subscribe(post => this.selectedPost = post));
  }

  ngOnInit() {
  }

}
