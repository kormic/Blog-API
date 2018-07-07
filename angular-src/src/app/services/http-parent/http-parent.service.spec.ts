import { TestBed, inject } from '@angular/core/testing';

import { HttpParentService } from './http-parent.service';

describe('HttpParentService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [HttpParentService]
    });
  });

  it('should be created', inject([HttpParentService], (service: HttpParentService) => {
    expect(service).toBeTruthy();
  }));
});
