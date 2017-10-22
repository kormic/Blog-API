import { Component, OnInit } from '@angular/core';
import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';
import { posts } from "../../mockData/mockPosts";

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
export class HomeComponent implements OnInit {

  states: string[] = ['normal','normal','normal','normal'];

  posts = posts;

  constructor() {
    // particlesJS.load('particles-js', '../assets/particles.json', () => {
    //   console.log("Particles loaded!");
    // })
  }

  ngOnInit() {
  }

  highlightMe(index: number) {
    this.states[index] = 'highlighted';
  }

  normalizeMe(index: number) {
    this.states[index] = 'normal';
  }

}
