import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { LoginRoutingModule } from './login-routing.module';
import { FormsModule } from '@angular/forms';
import { LoginComponent } from './components/login.component';
import { FlashMessagesModule } from 'angular2-flash-messages';
import { LoaderModule } from '../loader/loader.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    LoginRoutingModule,
    FlashMessagesModule, 
    LoaderModule
  ],
  declarations: [LoginComponent]
})
export class LoginModule { }
