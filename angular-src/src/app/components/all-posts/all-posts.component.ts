import { Component, OnInit } from '@angular/core';
import { ServerInfo } from '../../shared/serverInfo';
import { Post } from '../../model/domain/post/Post';
import { PostService } from '../../services/post-service/post-service';
import { LoaderService } from '../../modules/loader/services/loader.service';
import { Observable } from 'rxjs/Observable';

@Component({
  selector: 'app-all-posts',
  templateUrl: './all-posts.component.html',
  styleUrls: ['../home/home.component.css']
})
export class AllPostsComponent implements OnInit {

  $loading: Observable<boolean>;
  ServerInfo = ServerInfo;
  posts:Post[] = [];
  start: number = 0;
  end: number = 6;
  standarRows = 6;

  constructor(private loaderService: LoaderService, private postService: PostService) { }

  ngOnInit() {
    this.$loading = this.loaderService.getLoaderVisibility();
    this.postService.getAllPosts().subscribe(posts => this.posts = posts);
  }

  paginate(event) {
    this.start = event.first;
    this.end = this.start + parseInt(event.rows);
    console.log(this.start);
    console.log(this.end);
  }
}
