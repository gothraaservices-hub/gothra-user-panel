import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupSalesTableItemComponent } from './group-sales-table-item.component';

describe('GroupSalesTableItemComponent', () => {
  let component: GroupSalesTableItemComponent;
  let fixture: ComponentFixture<GroupSalesTableItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GroupSalesTableItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupSalesTableItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
