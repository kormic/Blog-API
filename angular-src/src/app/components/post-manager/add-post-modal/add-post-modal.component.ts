import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { AddPostDTO } from 'app/model/dto/AddPostDTO';
import { UserService } from 'app/services/user-service/user-service';
import { AddPostModalService } from './services/add-post-modal.service';
import { CategoriesService } from '../../../services/categories/categories.service';
import { Category } from '../../../model';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';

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
  postImageUrlOptions: string[] = ['adult-education-3258944_640.jpg','aerial-3303830_640.jpg', 'Angular2-825x510.png', 'child-3327374_640.png', 'code-647012_640.jpg'];
  postImageUrlOptionsSanitized: SafeUrl[] = [];
  selectedImage: SafeUrl;

  constructor(private userService: UserService, public addPostModalService: AddPostModalService,
    public categoriesService: CategoriesService, private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.categoriesService.getPostCategories().subscribe(categories => {
      this.categories = categories;
      this.selectedCategory = this.categories[0];
    });
    for(let postImageUrlOption of this.postImageUrlOptions) {
      this.postImageUrlOptionsSanitized.push(this.sanitizer.bypassSecurityTrustResourceUrl("http://localhost:3000/images/" + postImageUrlOption))
    }
    this.selectedImage = this.postImageUrlOptionsSanitized[0];      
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
