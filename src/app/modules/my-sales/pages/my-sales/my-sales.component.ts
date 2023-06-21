import { AfterViewInit, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-my-sales',
  templateUrl: './my-sales.component.html',
  styleUrls: ['./my-sales.component.scss']
})
export class MySalesComponent implements OnInit, AfterViewInit {

  public displayTabs: boolean = false;
  public currentTab: string = 'INDIVIDUAL';

  constructor(
    private router: Router,
  ) { }

  ngOnInit(): void {
    const url = this.router.url;

    if (url.includes('application') || url.includes('individual/false')) {
      this.displayTabs = false;
    } else {
      this.displayTabs = true;
    }

    if (url.includes('individual')) {
      this.currentTab = 'INDIVIDUAL';
    } else if (url.includes('group')) {
      this.currentTab = 'GROUP';
    } else {
      this.currentTab = 'PRE_SALES'
    }
  }

  ngAfterViewInit(): void {
    return;
    // window.location.reload();
  }

  public onClickTab(type: string): void {
    this.currentTab = type;

    if (type === 'INDIVIDUAL') {
      this.router.navigate(['/my-sales/individual/true']);
    } else if (type === 'GROUP') {
      this.router.navigate(['/my-sales/group']);
    } else if (type === 'PRE_SALES') {
      this.router.navigate(['/my-sales/pre-sales']);
    }
  }
}