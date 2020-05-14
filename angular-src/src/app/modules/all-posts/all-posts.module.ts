import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AllPostsComponent } from './components/all-posts.component';
import { AllPostsRoutingModule } from './all-posts-routing.module';
import { PaginatorModule } from 'primeng/primeng';
import { LoaderModule } from '../loader/loader.module';

@NgModule({
  imports: [
    CommonModule,
    AllPostsRoutingModule,
    PaginatorModule,
    LoaderModule
  ],
  exports: [AllPostsComponent],
  declarations: [AllPostsComponent]
})
export class AllPostsModule { }
