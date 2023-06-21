import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndividualSalesTableComponent } from './individual-sales-table.component';

describe('IndividualSalesTableComponent', () => {
  let component: IndividualSalesTableComponent;
  let fixture: ComponentFixture<IndividualSalesTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndividualSalesTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndividualSalesTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
