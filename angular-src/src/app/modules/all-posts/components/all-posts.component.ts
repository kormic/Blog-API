import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { environment } from 'environments/environment';
import { Post } from 'app/model/domain/post/Post';
import { LoaderService } from 'app/modules/loader/services/loader.service';
import { PostService } from 'app/services/post-service/post-service';

@Component({
  selector: 'app-all-posts',
  templateUrl: './all-posts.component.html',
  styleUrls: ['../../home/components/home.component.css']
})
export class AllPostsComponent implements OnInit {

  $loading: Observable<boolean>;
  mediaUrl = environment.mediaUrl;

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
  }
}
