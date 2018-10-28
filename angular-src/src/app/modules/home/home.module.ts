import { NgModule } from '@angular/core';

import { HomeComponent } from './components/home.component';
import { LoaderService } from '../loader/services/loader.service';
import { HomeRoutingModule } from './home.routing.module';
import { CommonModule } from '@angular/common';
import { CategoriesService } from 'app/services/categories/categories.service';
import { PostService } from 'app/services/post-service/post-service';
import { LoaderModule } from '../loader/loader.module';

@NgModule({
    imports: [
        CommonModule,
        HomeRoutingModule,
        LoaderModule
    ],
    exports: [],
    declarations: [HomeComponent],
    providers: [LoaderService, CategoriesService, PostService],
})
export class HomeModule { }
