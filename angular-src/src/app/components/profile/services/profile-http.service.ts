import { AuthService } from '../../../services/authentication/auth.service';
import { HttpParentService } from '../../../services/http-parent/http-parent.service';
import { Headers } from '@angular/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/Observable';
import { BehaviorSubject } from 'rxjs/BehaviorSubject';

@Injectable()
export class ProfileHttpService {

  constructor(
    private httpParent: HttpParentService,
    private authService: AuthService
  ) { }
}
