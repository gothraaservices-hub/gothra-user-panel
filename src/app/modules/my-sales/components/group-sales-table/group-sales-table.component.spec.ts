import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupSalesTableComponent } from './group-sales-table.component';

describe('GroupSalesTableComponent', () => {
  let component: GroupSalesTableComponent;
  let fixture: ComponentFixture<GroupSalesTableComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GroupSalesTableComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupSalesTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
