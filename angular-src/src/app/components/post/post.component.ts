import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Post } from 'app/model/domain/post/Post';
import { PostService } from 'app/services/post-service/post-service';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent implements OnInit {

  selectedPost: Post

  constructor(private route: ActivatedRoute, private postService: PostService) { 
    route.params.subscribe(params => this.postService.getPostByPostId(params.id).subscribe(post => this.selectedPost = post));
  }

  ngOnInit() {
  }

}
