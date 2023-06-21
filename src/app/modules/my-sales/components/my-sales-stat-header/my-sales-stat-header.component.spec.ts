import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MySalesStatHeaderComponent } from './my-sales-stat-header.component';

describe('MySalesStatHeaderComponent', () => {
  let component: MySalesStatHeaderComponent;
  let fixture: ComponentFixture<MySalesStatHeaderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MySalesStatHeaderComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MySalesStatHeaderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
