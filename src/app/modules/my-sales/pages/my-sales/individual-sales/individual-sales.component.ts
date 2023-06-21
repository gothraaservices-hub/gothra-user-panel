import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-individual-sales',
  templateUrl: './individual-sales.component.html',
  styleUrls: ['./individual-sales.component.scss']
})
export class IndividualSalesComponent implements OnInit {

  public isVerified: boolean = false;
  panelOpenState = false;


  constructor(
    private router: Router
  ) { }

  ngOnInit(): void {
    this.isVerified = this.router.url.includes('individual/true');
  }
}