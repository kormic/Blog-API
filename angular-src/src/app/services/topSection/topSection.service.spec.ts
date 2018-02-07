import { TestBed, inject } from '@angular/core/testing';

import { TopSectionService } from './topSection.service';

describe('TopSectionService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TopSectionService]
    });
  });

  it('should be created', inject([TopSectionService], (service: TopSectionService) => {
    expect(service).toBeTruthy();
  }));
});
