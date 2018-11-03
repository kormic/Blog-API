import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ProfileRoutingModule } from './profile-routing.module';
import { FlashMessagesModule } from 'angular2-flash-messages';
import { LoaderModule } from '../loader/loader.module';
import { ProfileComponent } from './components/profile.component';
import { SetProfileImageModalComponent } from './components/set-profile-image-modal/set-profile-image-modal.component';
import { LoaderService } from '../loader/services/loader.service';
import { DialogModule, FileUploadModule } from 'primeng/primeng';

@NgModule({
  imports: [
    CommonModule,
    ProfileRoutingModule,
    FlashMessagesModule,
    LoaderModule,
    DialogModule,
    FileUploadModule
  ],
  declarations: [ProfileComponent, SetProfileImageModalComponent],
  providers: [LoaderService]
})
export class ProfileModule { }
