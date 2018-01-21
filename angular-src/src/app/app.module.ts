import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { AppRoutingModule } from './app-routing.module';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FlashMessagesModule } from 'angular2-flash-messages';
import { AccordionModule, EditorModule } from 'primeng/primeng';

import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HomeComponent } from './components/home/home.component';
import { RegisterComponent } from './components/register/register.component';
import { LoginComponent } from './components/login/login.component';

import { ValidateService } from './services/validation/validate.service';
import { HttpParentService } from './services/http-parent/http-parent.service';
import { AuthService } from './services/authentication/auth.service';
import { UserService } from './services/user-service/user-service';
import { PostService } from './services/post-service/post-service';
import { ProfileComponent } from './components/profile/profile.component';
import { FooterComponent } from './components/footer/footer.component';
import { PostManagerComponent } from './components/post-manager/post-manager.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HomeComponent,
    RegisterComponent,
    LoginComponent,
    ProfileComponent,
    FooterComponent,
    PostManagerComponent
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    FlashMessagesModule,
    AccordionModule,
    EditorModule
  ],
  providers: [ValidateService, HttpParentService, AuthService, UserService, PostService],
  bootstrap: [AppComponent]
})
export class AppModule { }
