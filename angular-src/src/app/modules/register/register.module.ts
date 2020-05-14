import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RegisterRoutingModule } from './register-routing.module';
import { FlashMessagesModule } from 'angular2-flash-messages';
import { LoaderModule } from '../loader/loader.module';
import { RegisterComponent } from './components/register.component';
import { RegisterForm } from './components/register.form';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

@NgModule({
  imports: [
    CommonModule,
    RegisterRoutingModule,
    FormsModule,
    ReactiveFormsModule,
    FlashMessagesModule,
    LoaderModule
  ],
  declarations: [RegisterComponent],
  providers: [RegisterForm]
})
export class RegisterModule { }
