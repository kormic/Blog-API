import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { AddPostDTO } from 'app/model/dto/AddPostDTO';
import { UserService } from 'app/services/user-service/user-service';

@Component({
  selector: 'app-add-post-modal',
  templateUrl: './add-post-modal.component.html',
  styleUrls: ['./add-post-modal.component.css']
})
export class AddPostModalComponent implements OnInit {

  @Input()
  modalVisible: boolean = false;

  @Output()
  onUploadClicked: EventEmitter<AddPostDTO> = new EventEmitter();

  postTitle: string = '';
  postShortBody: string = '';
  postHtml: string = '';

  constructor(private userService: UserService) { }

  ngOnInit() {
  }

  uploadPost(addPostDTO: AddPostDTO) {
    if (this.postHtml != '' && this.postShortBody !='' && this.postTitle != '') {
      let post: AddPostDTO = {
        title: this.postTitle,
        body: this.postHtml,
        short_body: this.postShortBody,
        user_id: this.userService.user.id
      }
      this.onUploadClicked.emit(post);
    }
  }

}
