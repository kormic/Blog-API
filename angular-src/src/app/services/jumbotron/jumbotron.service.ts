import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';

@Injectable()
export class JumbotronService {

  $showJumbotron: BehaviorSubject<boolean> = new BehaviorSubject(false);

  constructor() { }

}
