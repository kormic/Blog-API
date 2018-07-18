import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FlashMessagesModule } from 'angular2-flash-messages';
import { EditorModule, DialogModule, InputTextModule, InputTextareaModule, PaginatorModule, DropdownModule, FileUploadModule } from 'primeng/primeng';

import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './components/home/home.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';
import { ProfileComponent } from './components/profile/profile.component';
import { FooterComponent } from './components/footer/footer.component';
import { PostManagerComponent } from './components/post-manager/post-manager.component';
import { AddPostModalComponent } from './components/post-manager/add-post-modal/add-post-modal.component';
import { PostComponent } from './components/post/post.component';
import { SetProfileImageModalComponent } from './components/profile/set-profile-image-modal/set-profile-image-modal.component';

import { ValidateService } from './services/validation/validate.service';
import { HttpParentService } from './services/http-parent/http-parent.service';
import { AuthService } from './services/authentication/auth.service';
import { UserService } from './services/user-service/user-service';
import { PostService } from './services/post-service/post-service';
import { AddPostModalService } from './components/post-manager/add-post-modal/services/add-post-modal.service';
import { CategoriesService } from './services/categories/categories.service';
import { RegisterForm } from './components/register/register.form';
import { ReactiveFormsModule } from '@angular/forms';
import { AllPostsComponent } from './components/all-posts/all-posts.component';
import { LoaderModule } from './modules/loader/loader.module';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    RegisterComponent,
    LoginComponent,
    ProfileComponent,
    FooterComponent,
    PostManagerComponent,
    AddPostModalComponent,
    PostComponent,
    SetProfileImageModalComponent,
    AllPostsComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    ReactiveFormsModule,
    HttpClientModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    LoaderModule,
    FlashMessagesModule,
    DialogModule,
    EditorModule,
    InputTextModule,
    InputTextareaModule,
    PaginatorModule,
    DropdownModule,
    FileUploadModule
  ],
  providers: [ValidateService, HttpParentService, AuthService, UserService, PostService, AddPostModalService, CategoriesService, RegisterForm],
  bootstrap: [AppComponent]
})
export class AppModule { }
