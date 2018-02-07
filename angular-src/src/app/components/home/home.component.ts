import { Component, OnInit, OnDestroy } from '@angular/core';
import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';
import { posts } from "../../mockData/mockPosts";
import { TopSectionService } from 'app/services/topSection/topSection.service';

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

  states: string[] = ['normal','normal','normal','normal'];

  posts = posts;

  constructor(private topSectionService: TopSectionService) {
    // particlesJS.load('particles-js', '../assets/particles.json', () => {
    //   console.log("Particles loaded!");
    // })
  }

  ngOnInit() {
    this.topSectionService.modifyTopSection(true, false)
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

}
