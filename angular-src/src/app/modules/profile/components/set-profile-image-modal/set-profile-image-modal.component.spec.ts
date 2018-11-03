import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { SetProfileImageModalComponent } from './set-profile-image-modal.component';

describe('SetProfileImageModalComponent', () => {
  let component: SetProfileImageModalComponent;
  let fixture: ComponentFixture<SetProfileImageModalComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ SetProfileImageModalComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(SetProfileImageModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
