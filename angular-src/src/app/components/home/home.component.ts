import { Component, OnInit } from '@angular/core';
import { trigger, state, style, transition, animate, keyframes } from '@angular/animations';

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

  posts = [{
    user_id: [1],
    date: "22/10/2018",
    title: "Node JS with Typescript",
    imageUrl: "assets/images/nodets.jpg",
    short_body: "Dummy post body",
    body: "This is the body of the dummy post.",
    likes: 10,
    tags: [1,2],
    category: [1]
  },
  {
    user_id: [1],
    date: "22/10/2018",
    title: "Angular Login Page",
    imageUrl: "assets/images/angular4.jpg",
    short_body: "Dummy post body",
    body: "This is the body of the dummy post.",
    likes: 10,
    tags: [1,2],
    category: [1]
  },
  {
    user_id: [1],
    date: "22/10/2018",
    title: "NGINX Config",
    imageUrl: "assets/images/nginx.jpg",
    short_body: "Dummy post body",
    body: "This is the body of the dummy post.",
    likes: 10,
    tags: [1,2],
    category: [1]
  },
  {
    user_id: [1],
    date: "22/10/2018",
    title: "Node JS with Typescript",
    imageUrl: "assets/images/nodets.jpg",
    short_body: "Dummy post body",
    body: "This is the body of the dummy post.",
    likes: 10,
    tags: [1,2],
    category: [1]
  },
  {
    user_id: [1],
    date: "22/10/2018",
    title: "Angular Login Page",
    imageUrl: "assets/images/angular4.jpg",
    short_body: "Dummy post body",
    body: "This is the body of the dummy post.",
    likes: 10,
    tags: [1,2],
    category: [1]
  },
  {
    user_id: [1],
    date: "22/10/2018",
    title: "NGINX Config",
    imageUrl: "assets/images/nginx.jpg",
    short_body: "Dummy post body",
    body: "This is the body of the dummy post.",
    likes: 10,
    tags: [1,2],
    category: [1]
  }
]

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
