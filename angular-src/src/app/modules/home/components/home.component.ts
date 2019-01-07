import { Component, OnInit } from '@angular/core';
import 'rxjs/add/operator/mergeMap';
import { Router } from '@angular/router';
import { Observable } from 'rxjs/Observable';
import { environment } from 'environments/environment';
import { Post } from 'app/model/domain/post/Post';
import { Category } from 'app/model';
import { LoaderService } from 'app/modules/loader/services/loader.service';
import { CategoriesService } from 'app/services/categories/categories.service';
import { PostService } from 'app/services/post-service/post-service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  $loading: Observable<boolean>;
  mediaUrl = environment.mediaUrl;
  posts:Post[] = [];
  categories: Category[];

  constructor(private router:Router, private loaderService: LoaderService, public categoriesService: CategoriesService, private postService: PostService) {}

  ngOnInit() {
    this.$loading = this.loaderService.getLoaderVisibility();
    
    this.categoriesService.getPostCategories()
    .flatMap(categories => {
      this.categoriesService.selectedCategory = categories[0];
      return this.categories = categories
    })
    .flatMap(() => {
      if (this.categoriesService.selectedCategory) {
        return this.postService.getPostsByCategory(this.categoriesService.selectedCategory.Id, null,null);
      }else {
        return this.postService.getPostsByCategory(this.categories[0].Id, null,null);
      }
    })
    .subscribe(posts => this.posts = posts);
  }

  categorySelected(category:Category) {
    this.categoriesService.selectedCategory = category;
    this.postService.getPostsByCategory(this.categoriesService.selectedCategory.Id).subscribe(posts => this.posts = posts);
  }

  categoryIsActive(category: Category) {
    return this.categoriesService.selectedCategory ? this.categoriesService.selectedCategory === category : false;
  }

  getAllPosts() {
    this.router.navigate(['all-posts']);
  }
}
