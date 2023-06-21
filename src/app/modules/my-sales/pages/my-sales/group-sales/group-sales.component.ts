import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-group-sales',
  templateUrl: './group-sales.component.html',
  styleUrls: ['./group-sales.component.scss']
})
export class GroupSalesComponent implements OnInit {

  public hasGroups: boolean = false;

  constructor() { }

  ngOnInit(): void { }
}