import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndividualSalesComponent } from './individual-sales.component';

describe('IndividualSalesComponent', () => {
  let component: IndividualSalesComponent;
  let fixture: ComponentFixture<IndividualSalesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndividualSalesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndividualSalesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
