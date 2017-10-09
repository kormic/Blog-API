import { TestBed, inject } from '@angular/core/testing';

import { ProfileHttpService } from './profile-http.service';

describe('ProfileHttpService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [ProfileHttpService]
    });
  });

  it('should be created', inject([ProfileHttpService], (service: ProfileHttpService) => {
    expect(service).toBeTruthy();
  }));
});
