import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-independent-delaer-application-form',
  templateUrl: './independent-delaer-application-form.component.html',
  styleUrls: ['./independent-delaer-application-form.component.scss']
})
export class IndependentDelaerApplicationFormComponent implements OnInit {

  genderList = [
    { id: 1, name: 'Male' },
    { id: 2, name: 'Female' },
    { id: 3, name: 'Other' },
  ];

  provinceList = [
    { id: 1, name: 'Central' },
    { id: 2, name: 'Eastern' },
    { id: 3, name: 'North Central' },
    { id: 4, name: 'Northern' },
    { id: 5, name: 'North Western' },
    { id: 6, name: 'Sabaragamuwa' },
    { id: 7, name: 'Southern' },
    { id: 8, name: 'Uva' },
    { id: 9, name: 'Western' },
  ];

  districtList = [
    { id: 1, name: 'Ampara' },
    { id: 2, name: 'Anuradhapura' },
    { id: 3, name: 'Badulla' },
    { id: 4, name: 'Batticaloa' },
    { id: 5, name: 'Colombo' },
    { id: 6, name: 'Galle' },
    { id: 7, name: 'Gampaha' },
    { id: 8, name: 'Hambantota' },
    { id: 9, name: 'Jaffna' },
  ];

  constructor(
    private router: Router
  ) { }

  ngOnInit(): void { }

  public onSubmit(): void {
    this.router.navigate(['/my-sales/individual/true']);
  }
}