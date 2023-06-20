import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-individual-table-item',
  templateUrl: './individual-table-item.component.html',
  styleUrls: ['./individual-table-item.component.scss']
})
export class IndividualTableItemComponent implements OnInit {

  panelOpenState = false;

  constructor() { }

  ngOnInit(): void {
  }

}
