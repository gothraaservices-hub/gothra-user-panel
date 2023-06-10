import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MySalesRoutingModule } from './my-sales-routing.module';
import { IndividualSalesComponent } from './pages/individual-sales/individual-sales.component';


@NgModule({
  declarations: [
    IndividualSalesComponent
  ],
  imports: [
    CommonModule,
    MySalesRoutingModule
  ]
})
export class MySalesModule { }
