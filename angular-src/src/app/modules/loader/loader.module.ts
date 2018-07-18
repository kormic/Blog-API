import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoaderComponent } from './componets/loader/loader.component';
import { LoaderService } from './services/loader.service';

@NgModule({
  imports: [
    CommonModule
  ],
  providers: [LoaderService],
  exports: [LoaderComponent],
  declarations: [LoaderComponent]
})
export class LoaderModule { }
