import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PostRoutingModule } from './post-routing.module';
import { LoaderModule } from '../loader/loader.module';
import { PostComponent } from './components/post.component';

@NgModule({
  imports: [
    CommonModule,
    PostRoutingModule,
    LoaderModule
  ],
  declarations: [PostComponent]
})
export class PostModule { }
