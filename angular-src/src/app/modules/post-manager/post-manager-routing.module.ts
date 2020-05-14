import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { PostManagerComponent } from './components/post-manager.component';

const routes: Routes = [{
  path: 'posts',
  component: PostManagerComponent
}];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PostManagerRoutingModule { }
