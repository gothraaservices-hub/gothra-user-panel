import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-independent-delaer-application-form',
  templateUrl: './independent-delaer-application-form.component.html',
  styleUrls: ['./independent-delaer-application-form.component.scss']
})
export class IndependentDelaerApplicationFormComponent implements OnInit {

  constructor(
    private router: Router
  ) { }

  ngOnInit(): void { }

  public onSubmit(): void {
    this.router.navigate(['/my-sales/individual/true']);
  }
}