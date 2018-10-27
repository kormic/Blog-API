import { Role } from '../../mockData/roles';
import { User } from '../../model/index';
import { AuthService } from '../../services/authentication/auth.service';
import { UserService } from '../../services/user-service/user-service';
import { Component, OnInit } from '@angular/core';
import { PostService } from 'app/services/post-service/post-service';
import { FlashMessagesService } from 'angular2-flash-messages';
import { Post } from 'app/model/domain/post/Post';
import { modalVisible } from './set-profile-image-modal/set-profile-image-modal-visibility';
import { LoaderService } from '../../modules/loader/services/loader.service';
import { Observable } from 'rxjs/Observable';
import { environment } from 'environments/environment';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  $loading: Observable<boolean>;
  apiUrl = environment.url;
  modalVisible;
  Role = Role
  user: User;

  constructor(
    private authService: AuthService,
    private loaderService: LoaderService,
    private userService: UserService, 
    private postService: PostService,
    private fMessage: FlashMessagesService
  ) {
    this.user = this.userService.user;
    this.postService.getPostsByUserId(this.user.id).subscribe((posts: Post[]) => {
      this.user.posts = posts;
    }, (error: Response) => {
      this.fMessage.show(error.statusText, { cssClass: 'alert-danger', timeout: 3000 })
    });
  }

  ngOnInit() {
    this.$loading = this.loaderService.getLoaderVisibility();
  }

  onUploadClick() {
    this.modalVisible = true;
    // this.userService.setProfileImageUrl("https://www.facebook.com/photo.php?fbid=10207078873272264&set=a.1571702494509.2077896.1293905410&type=3").subscribe(res => {
    //   console.log(res);
    // })
  }

  setProfileImg(imageUrl: string) {
    //Refresh to clear cache and set image.
    //Probably will fix this by setting a different image name on the server
    location.reload();
  }
}
