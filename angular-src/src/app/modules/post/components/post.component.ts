import { Component, OnInit, ViewChild, Renderer2, ElementRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Observable } from 'rxjs/Observable';
import { environment } from 'environments/environment';
import { Post } from 'app/model/domain/post/Post';
import { User, Category } from 'app/model';
import { LikePostDTO } from 'app/model/dto/LikePostDTO';
import { LoaderService } from 'app/modules/loader/services/loader.service';
import { PostService } from 'app/services/post-service/post-service';
import { AuthService, UserService } from 'app/services';
import { CategoriesService } from 'app/services/categories/categories.service';
import { PostLikeStatusDTO } from 'app/model/dto/PostLikeStatusDTO';
import { NumberOfLikesDTO } from 'app/model/dto/NumberOfLikesDTO';
import { GeneralResponseDTO } from 'app/model/dto/GeneralResponseDTO';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent implements OnInit {

  @ViewChild('likeArrow') likeArrow: ElementRef;

  apiUrl = environment.url;
  selectedPost: Post
  user: User;
  likePostDTO: LikePostDTO = {
    post_id: -1,
    like: false 
  };
  categories: Category[] = [];
  $loading: Observable<boolean>;

  constructor(
    private route: ActivatedRoute,
    private loaderService: LoaderService,
    private postService: PostService,
    private authService: AuthService,
    private userService: UserService,
    private categoriesService: CategoriesService,
    private renderer: Renderer2
  ) {
   }

  ngOnInit() {
    this.$loading = this.loaderService.getLoaderVisibility();

    this.categoriesService.getPostCategories().subscribe(categories => {
      this.categories = categories
    });
    
    this.route.params.subscribe(params => {
      this.userService.getUserByPostId(params.id).subscribe(user => this.user = user);
      this.postService.getPostByPostId(params.id).subscribe(post => this.selectedPost = post);
      this.likePostDTO.post_id = params.id;
      if(this.authService.isLoggedIn()) {
        this.postService.getUserPostLikeStatus(this.likePostDTO.post_id).subscribe((response: PostLikeStatusDTO) => {
          this.likePostDTO.like = response.like;
          this.likePostDTO.like ? this.renderer.setStyle(this.likeArrow.nativeElement, 'color', 'darkslategray') : this.renderer.removeStyle(this.likeArrow.nativeElement, 'color');
          this.postService.getNumberOfPostLikes(this.likePostDTO.post_id).subscribe((response: NumberOfLikesDTO) => {
            this.selectedPost.likes = response.likes;
          });
        });
      }
    });
  }

  togglePostLike() {
    if(this.userService.user) {
      this.likePostDTO.like = !this.likePostDTO.like;
      this.postService.likePost(this.likePostDTO).subscribe((response: GeneralResponseDTO) => {
        if(response.success) {
          this.likePostDTO.like ? this.renderer.setStyle(this.likeArrow.nativeElement, 'color', 'darkslategray') : this.renderer.removeStyle(this.likeArrow.nativeElement, 'color');
        }
        this.postService.getNumberOfPostLikes(this.likePostDTO.post_id).subscribe((response: NumberOfLikesDTO) => {
          this.selectedPost.likes = response.likes;
        })
      }); 
    }else {
      alert("You are not logged in!");
    }
  }

  showCategory(): string {
      let category = this.categories.filter(cat => cat.Id === this.selectedPost.categoryId)[0];
      if(category){
        return category.Name
      }else {
        return 'No Category Set';
      }
  }
}
