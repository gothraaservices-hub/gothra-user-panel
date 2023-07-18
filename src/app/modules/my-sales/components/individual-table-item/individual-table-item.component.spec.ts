import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IndividualTableItemComponent } from './individual-table-item.component';

describe('IndividualTableItemComponent', () => {
  let component: IndividualTableItemComponent;
  let fixture: ComponentFixture<IndividualTableItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ IndividualTableItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IndividualTableItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
