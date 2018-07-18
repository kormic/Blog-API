import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';

@Injectable()
export class LoaderService {

  $loaderIsVisible = new BehaviorSubject(false);

  constructor() { }

  setLoaderVisibility(visible: boolean) {
    this.$loaderIsVisible.next(visible);
  }
}
