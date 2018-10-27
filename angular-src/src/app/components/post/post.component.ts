import { Component, OnInit, ViewChild, Renderer2, ElementRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Post } from '../../model/domain/post/Post';
import { PostService } from '../../services/post-service/post-service';
import { UserService } from '../../services/user-service/user-service';
import { CategoriesService } from '../../services/categories/categories.service';
import { User } from '../../model/domain/user/User';
import { LikePostDTO } from '../../model/dto/LikePostDTO';
import { GeneralResponseDTO } from '../../model/dto/GeneralResponseDTO'; 
import { PostLikeStatusDTO } from '../../model/dto/PostLikeStatusDTO';
import { NumberOfLikesDTO } from '../../model/dto/NumberOfLikesDTO';
import { Category } from '../../model';
import { AuthService } from '../../services';
import { LoaderService } from '../../modules/loader/services/loader.service';
import { Observable } from 'rxjs/Observable';
import { environment } from 'environments/environment';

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
