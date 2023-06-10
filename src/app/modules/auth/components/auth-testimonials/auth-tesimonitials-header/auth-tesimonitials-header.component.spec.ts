import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthTesimonitialsHeaderComponent } from './auth-tesimonitials-header.component';

describe('AuthTesimonitialsHeaderComponent', () => {
  let component: AuthTesimonitialsHeaderComponent;
  let fixture: ComponentFixture<AuthTesimonitialsHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuthTesimonitialsHeaderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthTesimonitialsHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
