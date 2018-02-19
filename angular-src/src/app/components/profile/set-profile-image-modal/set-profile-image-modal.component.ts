import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { UserService } from '../../../services';
import { ServerInfo } from '../../../shared/serverInfo';

@Component({
  selector: 'app-set-profile-image-modal',
  templateUrl: './set-profile-image-modal.component.html',
  styleUrls: ['./set-profile-image-modal.component.css']
})
export class SetProfileImageModalComponent implements OnInit {

  @Input()
  modalVisible: boolean = false;

  @Output()
  updateImage: EventEmitter<string> = new EventEmitter();

  constructor(private userService: UserService) { }

  ngOnInit() {
  }

  myUploader(event: any){
    this.userService.uploadProfileImage(event['files'][0]).subscribe(response => {
      if(response.success) {
       this.userService.user.profileImageUrl = `/profile-images/${this.userService.user.id}/profile.${event['files'][0]['name'].split('.')[1]}`
       this.userService.storeUser(this.userService.user);
       this.updateImage.emit(this.userService.user.profileImageUrl);
      }else {
        alert(response.errorMessage);
      }
    });
  }

}
