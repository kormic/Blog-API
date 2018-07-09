import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { HomeComponent, RegisterComponent, NavbarComponent, LoginComponent, ProfileComponent, PostManagerComponent } from './components/index';
import { PostComponent } from 'app/components/post/post.component';
import { AllPostsComponent } from './components/all-posts/all-posts.component';

const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    children: []
  },
  {
    path: 'register',
    component: RegisterComponent,
    children: []
  },
  {
    path: 'login',
    component: LoginComponent,
    children: []
  },
  {
    path: 'post/:id',
    component: PostComponent
  },
  {
    path: 'posts',
    component: PostManagerComponent
  },
  {
    path: 'all-posts',
    component: AllPostsComponent
  },
  {
    path: 'profile',
    component: ProfileComponent,
    children: []
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
