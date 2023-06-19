import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-sales',
  templateUrl: './my-sales.component.html',
  styleUrls: ['./my-sales.component.scss']
})
export class MySalesComponent implements OnInit {

  public displayTabs: boolean = false;
  public currentTab: string = 'INDIVIDUAL';

  constructor(
    private router: Router,
  ) { }

  ngOnInit(): void { }

  public onClickTab(type: string): void {
    this.currentTab = type;

    if (type === 'INDIVIDUAL') {
      this.router.navigate(['/my-sales/individual']);
    } else if (type === 'GROUP') {
      this.router.navigate(['/my-sales/group']);
    } else if (type === 'PRE_SALES') {
      this.router.navigate(['/my-sales/pre-sales']);
    }
  }
}