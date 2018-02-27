import { Component, OnInit, ViewChild, Renderer2, ElementRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Post } from '../../model/domain/post/Post';
import { PostService } from '../../services/post-service/post-service';
import { UserService } from '../../services/user-service/user-service';
import { User } from '../../model/domain/user/User';
import { ServerInfo } from '../../shared/serverInfo';
import { LikePostDTO } from '../../model/dto/LikePostDTO';
import { LikePostResponseDTO } from '../../model/dto/LikePostResponseDTO';
import { PostLikeStatusDTO } from '../../model/dto/PostLikeStatusDTO';
import { NumberOfLikesDTO } from '../../model/dto/NumberOfLikesDTO';

@Component({
  selector: 'app-post',
  templateUrl: './post.component.html',
  styleUrls: ['./post.component.css']
})
export class PostComponent implements OnInit {

  @ViewChild('likeArrow') likeArrow: ElementRef;

  ServerInfo = ServerInfo;
  selectedPost: Post
  user: User;
  likePostDTO: LikePostDTO = {
    post_id: -1,
    like: false 
  };

  constructor(
    private route: ActivatedRoute, 
    private postService: PostService,
    private userService: UserService,
    private renderer: Renderer2
  ) { }

  ngOnInit() {
    this.user = this.userService.user;
    this.route.params.subscribe(params => {
      this.postService.getPostByPostId(params.id).subscribe(post => this.selectedPost = post);
      this.likePostDTO.post_id = params.id;
      this.postService.getUserPostLikeStatus(this.likePostDTO.post_id).subscribe((response: PostLikeStatusDTO) => {
        this.likePostDTO.like = response.like;
        this.likePostDTO.like ? this.renderer.setStyle(this.likeArrow.nativeElement, 'color', 'darkslategray') : this.renderer.removeStyle(this.likeArrow.nativeElement, 'color');
      });
      this.postService.getNumberOfPostLikes(this.likePostDTO.post_id).subscribe((response: NumberOfLikesDTO) => {
        this.selectedPost.likes = response.likes;
      });
    });
  }

  togglePostLike() {
    this.likePostDTO.like = !this.likePostDTO.like;
    this.postService.likePost(this.likePostDTO).subscribe((response: LikePostResponseDTO) => {
      if(response.success) {
        this.likePostDTO.like ? this.renderer.setStyle(this.likeArrow.nativeElement, 'color', 'darkslategray') : this.renderer.removeStyle(this.likeArrow.nativeElement, 'color');
      }
      this.postService.getNumberOfPostLikes(this.likePostDTO.post_id).subscribe((response: NumberOfLikesDTO) => {
        this.selectedPost.likes = response.likes;
      })
    });    
  }
}
