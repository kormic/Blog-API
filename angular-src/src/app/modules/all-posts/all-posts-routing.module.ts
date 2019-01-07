import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { AllPostsComponent } from './components/all-posts.component';
import { LoaderService } from '../loader/services/loader.service';
import { PostService } from 'app/services/post-service/post-service';

const routes: Routes = [
  {
    path: 'all-posts',
    component: AllPostsComponent
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
  providers: [LoaderService, PostService]
})
export class AllPostsRoutingModule { }
