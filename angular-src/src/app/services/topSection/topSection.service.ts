import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';

@Injectable()
export class TopSectionService {

  $showJumbotron: BehaviorSubject<boolean> = new BehaviorSubject(false);
  $colorNavIsDarkSlateGreen: BehaviorSubject<boolean> = new BehaviorSubject(false);

  constructor() { }

  modifyTopSection(showJumbotron: boolean, colorNavIsDarkSlateGreen: boolean) {
    this.$showJumbotron.next(showJumbotron);
    this.$colorNavIsDarkSlateGreen.next(colorNavIsDarkSlateGreen);
  }
}
