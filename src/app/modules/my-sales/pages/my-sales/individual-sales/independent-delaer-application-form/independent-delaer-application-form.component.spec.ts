import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndependentDelaerApplicationFormComponent } from './independent-delaer-application-form.component';

describe('IndependentDelaerApplicationFormComponent', () => {
  let component: IndependentDelaerApplicationFormComponent;
  let fixture: ComponentFixture<IndependentDelaerApplicationFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndependentDelaerApplicationFormComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndependentDelaerApplicationFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
