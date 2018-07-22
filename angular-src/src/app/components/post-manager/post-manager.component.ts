import { Component, OnInit, ViewChild } from '@angular/core';
import { posts } from "../../mockData/mockPosts";
import { User } from 'app/model/domain/user/User';
import { UserService } from '../../services/user-service/user-service';
import { PostService } from '../../services/post-service/post-service';
import { FlashMessagesService } from 'angular2-flash-messages';
import { AddPostDTO } from '../../model/dto/AddPostDTO';
import { Post } from '../../model/domain/post/Post';
import { AddPostModalService  } from './add-post-modal/services/add-post-modal.service';
import { CategoriesService } from '../../services/categories/categories.service';
import { Category } from '../../model';
import { ServerInfo } from '../../shared/serverInfo';
import { HttpErrorResponse } from '@angular/common/http';
import { AddPostModalComponent } from './add-post-modal/add-post-modal.component';
import { LoaderService } from '../../modules/loader/services/loader.service';
import { Observable } from 'rxjs/Observable';

@Component({
  selector: 'app-post-manager',
  templateUrl: './post-manager.component.html',
  styleUrls: ['./post-manager.component.css']
})
export class PostManagerComponent implements OnInit {

  @ViewChild("addPostModal") addPostModal: AddPostModalComponent;

  $loading: Observable<boolean>;
  ServerInfo = ServerInfo

  user: User;
  start: number = 0;
  end: number = 5;
  standarRows = 5;
  filteredPosts: Post[] = [];
  categories: Category[] = [];
  selectedCategory: Category;
  filterString = '';

  constructor(
    private loaderService: LoaderService,
    private userService: UserService,
    private postService: PostService,
    private fMessage: FlashMessagesService,
    public addPostModalService: AddPostModalService,
    public categoriesService: CategoriesService
  ) {
    this.user = this.userService.user;
  }

  ngOnInit() {
    this.$loading = this.loaderService.getLoaderVisibility();
    this.getPosts();
    this.categoriesService.getPostCategories().subscribe(categories => this.categories = categories);
  }

  onAddPostModalClicked() {
    this.addPostModalService.modalVisible = true;
  }

  uploadEvent(addPostDTO: AddPostDTO) {
    this.postService.addPost(addPostDTO).subscribe((res) => {
      if(res.success){
        this.fMessage.show(res.msg, { cssClass: 'alert-primary', timeout: 3000 });
        this.getPosts();
        this.addPostModal.clear();
      }else {
        this.fMessage.show(res['errorMessage'], { cssClass: 'alert-danger', timeout: 3000 });
      }
    }, (error: HttpErrorResponse) => {
      if(error.status === 413) {
        this.fMessage.show("The article's size is too large. Please reduce it to 5mb", { cssClass: 'alert-danger', timeout: 3000 });
      }else {
        this.fMessage.show(error.message, { cssClass: 'alert-danger', timeout: 3000 });
      }
    });
  }

  getPosts() {
    this.postService.getPostsByUserId(this.user.id).subscribe((posts: Post[]) => {
      this.user.posts = posts;
      this.filteredPosts = this.user.posts;
    }, (error: HttpErrorResponse) => {
      this.fMessage.show(error.statusText, { cssClass: 'alert-danger', timeout: 3000 });
    });
  }

  filterPosts() {
    if(this.filterString.length > 0 && this.selectedCategory) {
      this.filteredPosts = this.user.posts.filter(post => post.title.toLowerCase().startsWith(this.filterString.toLowerCase()) && post.categoryId == this.selectedCategory.Id);
    } else if (!this.selectedCategory){
      this.filteredPosts = this.user.posts.filter(post => post.title.toLowerCase().startsWith(this.filterString.toLowerCase()));
    } else if (this.filterString.length === 0) {
      this.filteredPosts = this.user.posts.filter(post => {
        if(!post.categoryId)
          return false;
        return post.categoryId == this.selectedCategory.Id;
      });
    }
  }

  filterByCategory(category?: Category) {
    this.selectedCategory = category;
    if(!this.selectedCategory){
      this.filteredPosts = this.user.posts.filter(post => post.title.toLowerCase().startsWith(this.filterString.toLowerCase()));
    }else {
      this.filteredPosts = this.user.posts.filter(post => {
        if(!post.categoryId)
          return false;
        return post.categoryId == this.selectedCategory.Id && post.title.toLowerCase().startsWith(this.filterString.toLowerCase());
      });
    }
  }

  paginate(event) {
    this.start = event.first
    this.end = this.start + parseInt(event.rows);
    //event.rows = Number of rows to display in new page
    //event.page = Index of the new page
    //event.pageCount = Total number of pages
  }
}
