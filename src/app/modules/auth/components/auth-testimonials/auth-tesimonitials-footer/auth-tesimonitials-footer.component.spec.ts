import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthTesimonitialsFooterComponent } from './auth-tesimonitials-footer.component';

describe('AuthTesimonitialsFooterComponent', () => {
  let component: AuthTesimonitialsFooterComponent;
  let fixture: ComponentFixture<AuthTesimonitialsFooterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuthTesimonitialsFooterComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthTesimonitialsFooterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
