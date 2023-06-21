import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-individual-table-item',
  templateUrl: './individual-table-item.component.html',
  styleUrls: ['./individual-table-item.component.scss']
})
export class IndividualTableItemComponent implements OnInit {

  @Input() index: number = 0;

  constructor() { }

  ngOnInit(): void {
  }

}
