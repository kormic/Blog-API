import { Component, OnInit, OnDestroy } from '@angular/core';
import { ServerInfo } from '../../shared/serverInfo';
import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';
import { posts } from "../../mockData/mockPosts";
import { TopSectionService } from 'app/services/topSection/topSection.service';
import { PostService } from '../../services/post-service/post-service';
import { CategoriesService } from '../../services/categories/categories.service';
import { Post } from '../../model/domain/post/Post';
import { Category } from '../../model';
import 'rxjs/add/operator/mergeMap';

declare var particlesJS: any;

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  animations: [
    trigger('higlight', [
      state('normal', style({
            'margin-top': '0rem',
        })),
        state('highlighted', style({
            'margin-top': '-2rem',
        })),
        transition('normal <=> highlighted', animate('200ms ease-in'))
    ])
  ]
})
export class HomeComponent implements OnInit, OnDestroy {

  ServerInfo = ServerInfo;

  states: string[] = ['normal','normal','normal','normal'];

  posts:Post[] = [];

  categories: Category[];

  constructor(private topSectionService: TopSectionService, public categoriesService: CategoriesService, private postService: PostService) {
    particlesJS.load('particles-js', '../assets/particles.json', () => {
      console.log("Particles loaded!");
    })
  }

  ngOnInit() {
    this.topSectionService.modifyTopSection(true, false);
    this.categoriesService.getPostCategories()
    .flatMap(categories => this.categories = categories)
    .flatMap(() => this.postService.getPostsByCategory(this.categories[0].Id, null,null))
    .subscribe(posts => this.posts = posts);

  }

  ngOnDestroy() {
    this.topSectionService.modifyTopSection(false, true);
  }

  highlightMe(index: number) {
    this.states[index] = 'highlighted';
  }

  normalizeMe(index: number) {
    this.states[index] = 'normal';
  }

  categorySelected(category:Category) {
    this.postService.getPostsByCategory(category.Id).subscribe(posts => this.posts = posts);
  }
}
