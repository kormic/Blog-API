import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { AddPostDTO } from 'app/model/dto/AddPostDTO';
import { UserService } from 'app/services/user-service/user-service';
import { AddPostModalService } from './services/add-post-modal.service';
import { CategoriesService } from '../../../services/categories/categories.service';
import { Category } from '../../../model';

@Component({
  selector: 'app-add-post-modal',
  templateUrl: './add-post-modal.component.html',
  styleUrls: ['./add-post-modal.component.css']
})
export class AddPostModalComponent implements OnInit {

  @Output()
  onUploadClicked: EventEmitter<AddPostDTO> = new EventEmitter();

  postTitle: string = '';
  postShortBody: string = '';
  postHtml: string = '';
  categories: Category[] = [];
  selectedCategory: Category;

  constructor(private userService: UserService, public addPostModalService: AddPostModalService,
    public categoriesService: CategoriesService) { }

  ngOnInit() {
    this.categoriesService.getPostCategories().subscribe(categories => {
      this.categories = categories;
      this.selectedCategory = this.categories[0];

    });
  }

  uploadPost(addPostDTO: AddPostDTO) {
    let createdAt = new Date();
    if (this.postHtml != '' && this.postShortBody !='' && this.postTitle != '') {
      let post: AddPostDTO = {
        title: this.postTitle,
        body: this.postHtml,
        short_body: this.postShortBody,
        user_id: this.userService.user.id,
        createdAt: createdAt.getFullYear() + '-' + (createdAt.getMonth() + 1) + '-' + createdAt.getDate(),
        categoryId: this.selectedCategory.Id || -1
      }
      this.onUploadClicked.emit(post);
      this.addPostModalService.modalVisible = false;
    }
  }

  setSelectedCategory(category: Category) {
    this.selectedCategory = category;
  }
}
