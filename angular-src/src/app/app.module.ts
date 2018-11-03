import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { EditorModule, DialogModule, InputTextModule, InputTextareaModule, PaginatorModule, DropdownModule } from 'primeng/primeng';

import { AppComponent } from './app.component';

import { ValidateService } from './services/validation/validate.service';
import { HttpParentService } from './services/http-parent/http-parent.service';
import { AuthService } from './services/authentication/auth.service';
import { UserService } from './services/user-service/user-service';
import { PostService } from './services/post-service/post-service';
import { CategoriesService } from './services/categories/categories.service';
import { HomeModule } from './modules/home/home.module';
import { AllPostsModule } from './modules/all-posts/all-posts.module';
import { LoginModule } from './modules/login/login.module';
import { RegisterModule } from './modules/register/register.module';
import { ProfileModule } from './modules/profile/profile.module';
import { PostManagerModule } from './modules/post-manager/post-manager.module';
import { PostModule } from './modules/post/post.module';
import { CoreModule } from './modules/core/core.module';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    BrowserAnimationsModule,
    CoreModule.forRoot(),
    DialogModule,
    EditorModule,
    InputTextModule,
    InputTextareaModule,
    PaginatorModule,
    DropdownModule,
    LoginModule,
    RegisterModule,
    HomeModule,
    AllPostsModule,
    ProfileModule,
    PostManagerModule,
    PostModule,
    AppRoutingModule
  ],
  providers: [ValidateService, HttpParentService, AuthService, UserService, PostService, CategoriesService],
  bootstrap: [AppComponent]
})
export class AppModule { }
