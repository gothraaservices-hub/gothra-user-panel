import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-group-sales-table-item',
  templateUrl: './group-sales-table-item.component.html',
  styleUrls: ['./group-sales-table-item.component.scss']
})
export class GroupSalesTableItemComponent implements OnInit {

  @Input() index: number = 0;

  constructor() { }

  ngOnInit(): void { }
}
