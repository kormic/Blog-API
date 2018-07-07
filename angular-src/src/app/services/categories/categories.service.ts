import { Injectable } from '@angular/core';
import { HttpParentService } from '../http-parent/http-parent.service';
import 'rxjs/add/operator/map';
import { ServerInfo } from '../../shared/serverInfo';
import { Observable } from 'rxjs/Observable';
import { HttpHeaders } from '@angular/common/http';
import { CategoriesResponseDTO } from '../../model/dto/CategoriesResponseDTO';
import { Category } from '../../model/domain/Category';

@Injectable()
export class CategoriesService {

  headers: HttpHeaders;
  selectedCategory: Category;

  constructor(private httpParent: HttpParentService) {
    this.headers = new HttpHeaders({'Content-Type':'application/json'});
   }

   getPostCategories(): Observable<Category[]> {
    return this.httpParent.getRequest("categories").map(res => (<CategoriesResponseDTO>res).categories);
   }

}
