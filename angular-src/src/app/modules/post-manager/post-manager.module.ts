import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PostManagerRoutingModule } from './post-manager-routing.module';
import { PostManagerComponent } from './components/post-manager.component';
import { AddPostModalComponent } from './components/add-post-modal/add-post-modal.component';
import { AddPostModalService } from './components/add-post-modal/services/add-post-modal.service';
import { FlashMessagesModule } from 'angular2-flash-messages';
import { FormsModule } from '@angular/forms';
import { PaginatorModule, DialogModule, EditorModule } from 'primeng/primeng';
import { LoaderModule } from '../loader/loader.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    PostManagerRoutingModule,
    FlashMessagesModule,
    PaginatorModule,
    LoaderModule,
    DialogModule,
    EditorModule
  ],
  declarations: [PostManagerComponent, AddPostModalComponent],
  providers: [AddPostModalService]
})
export class PostManagerModule { }
