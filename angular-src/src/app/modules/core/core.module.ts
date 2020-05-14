import { NgModule, Optional, SkipSelf, ModuleWithProviders } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { EditorModule, DialogModule, InputTextModule, InputTextareaModule, PaginatorModule, DropdownModule } from 'primeng/primeng';

import { LoginModule } from '../login/login.module';
import { RegisterModule } from '../register/register.module';
import { HomeModule } from '../home/home.module';
import { AllPostsModule } from '../all-posts/all-posts.module';
import { ProfileModule } from '../profile/profile.module';
import { PostManagerModule } from '../post-manager/post-manager.module';
import { PostModule } from '../post/post.module';

import { FooterComponent } from './components/footer/footer.component';
import { NavbarComponent } from './components/navbar/navbar.component';

import { ValidateService, AuthService, UserService } from 'app/services';
import { HttpParentService } from 'app/services/http-parent/http-parent.service';
import { PostService } from 'app/services/post-service/post-service';
import { CategoriesService } from 'app/services/categories/categories.service';

@NgModule({
  imports: [
    CommonModule,
    BrowserAnimationsModule,
    HttpClientModule,
    RouterModule,
    LoginModule,
    RegisterModule,
    HomeModule,
    AllPostsModule,
    ProfileModule,
    PostManagerModule,
    PostModule,
    DialogModule,
    EditorModule,
    InputTextModule,
    InputTextareaModule,
    PaginatorModule,
    DropdownModule
  ],
  declarations: [FooterComponent, NavbarComponent],
  exports: [CommonModule, FooterComponent, NavbarComponent]
})
export class CoreModule { 
  constructor (@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error(
        'CoreModule is already loaded. Import it in the AppModule only');
    }
  }

  static forRoot(): ModuleWithProviders {
    return {
      ngModule: CoreModule,
      providers: [ValidateService, HttpParentService, AuthService, UserService, PostService, CategoriesService]
    };
  }
}
