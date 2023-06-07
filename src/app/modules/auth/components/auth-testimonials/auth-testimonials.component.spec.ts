import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AuthTestimonialsComponent } from './auth-testimonials.component';

describe('AuthTestimonialsComponent', () => {
  let component: AuthTestimonialsComponent;
  let fixture: ComponentFixture<AuthTestimonialsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ AuthTestimonialsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AuthTestimonialsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
