import { Component, OnInit } from '@angular/core';
import { ServerInfo } from '../../shared/serverInfo';
import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';
import { PostService } from '../../services/post-service/post-service';
import { CategoriesService } from '../../services/categories/categories.service';
import { Post } from '../../model/domain/post/Post';
import { Category } from '../../model';
import 'rxjs/add/operator/mergeMap';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  ServerInfo = ServerInfo;

  posts:Post[] = [];

  categories: Category[];

  constructor(public categoriesService: CategoriesService, private postService: PostService) {}

  ngOnInit() {
    this.categoriesService.getPostCategories()
    .flatMap(categories => this.categories = categories)
    .flatMap(() => this.postService.getPostsByCategory(this.categories[0].Id, null,null))
    .subscribe(posts => this.posts = posts);

  }

  categorySelected(category:Category) {
    this.postService.getPostsByCategory(category.Id).subscribe(posts => this.posts = posts);
  }
}
