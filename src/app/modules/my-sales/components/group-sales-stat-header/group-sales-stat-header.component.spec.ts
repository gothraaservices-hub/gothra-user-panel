import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GroupSalesStatHeaderComponent } from './group-sales-stat-header.component';

describe('GroupSalesStatHeaderComponent', () => {
  let component: GroupSalesStatHeaderComponent;
  let fixture: ComponentFixture<GroupSalesStatHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GroupSalesStatHeaderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GroupSalesStatHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
