import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-set-profile-image-modal',
  templateUrl: './set-profile-image-modal.component.html',
  styleUrls: ['./set-profile-image-modal.component.css']
})
export class SetProfileImageModalComponent implements OnInit {

  @Input()
  modalVisible: boolean = false;

  constructor() { }

  ngOnInit() {
  }

}
