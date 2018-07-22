import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';
import { Observable } from 'rxjs/Observable';

@Injectable()
export class LoaderService {

  private $loaderIsVisible = new BehaviorSubject<boolean>(false);

  setLoaderVisibility(visible: boolean) {
    this.$loaderIsVisible.next(visible);
  }

  getLoaderVisibility(): Observable<boolean> {
    return this.$loaderIsVisible.asObservable();
  }
}
