import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { UserService } from '../../../services';
import { ServerInfo } from '../../../shared/serverInfo';
import { modalVisible } from './set-profile-image-modal-visibility';

@Component({
  selector: 'app-set-profile-image-modal',
  templateUrl: './set-profile-image-modal.component.html',
  styleUrls: ['./set-profile-image-modal.component.css']
})
export class SetProfileImageModalComponent implements OnInit {

  @Input()
  modalVisible = modalVisible;

  @Output()
  updateImage: EventEmitter<string> = new EventEmitter();

  imageUrl: string;

  constructor(private userService: UserService) { }

  ngOnInit() {
  }

  uploadImageUrl() {
    if (this.imageUrl.length > 3) {
      this.userService.setProfileImageUrl(this.imageUrl).subscribe(response => {
        if (response.success) {
          this.userService.user.profileImageUrl = this.imageUrl
          this.userService.storeUser(this.userService.user);
        }
      });
    }
  }

  myUploader(event: any) {
    this.userService.uploadProfileImage(event['files'][0]).subscribe(response => {
      if (response.success) {
        this.userService.user.profileImageUrl = `/profile-images/${this.userService.user.id}/profile.${event['files'][0]['name'].split('.')[1]}`
        this.userService.storeUser(this.userService.user);
      } else {
        alert(response.errorMessage);
      }
    });
  }

}
