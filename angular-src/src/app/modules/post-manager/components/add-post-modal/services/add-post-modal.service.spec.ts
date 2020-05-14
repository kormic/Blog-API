import { TestBed, inject } from '@angular/core/testing';

import { AddPostModalService } from './add-post-modal.service';

describe('AddPostModalService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AddPostModalService]
    });
  });

  it('should be created', inject([AddPostModalService], (service: AddPostModalService) => {
    expect(service).toBeTruthy();
  }));
});
