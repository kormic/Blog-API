import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoginRoutingModule } from './login-routing.module';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from './components/login.component';
import { FlashMessagesModule } from 'angular2-flash-messages';
import { LoaderModule } from '../loader/loader.module';
import { ForgotComponent } from './components/forgot/forgot.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LoginRoutingModule,
    FlashMessagesModule, 
    LoaderModule
  ],
  declarations: [LoginComponent, ForgotComponent, ResetPasswordComponent]
})
export class LoginModule { }
