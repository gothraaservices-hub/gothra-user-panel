import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MySalesRoutingModule } from './my-sales-routing.module';
import { IndividualSalesComponent } from './pages/individual-sales/individual-sales.component';
import { GroupSalesComponent } from './pages/group-sales/group-sales.component';
import { PreSalesComponent } from './pages/pre-sales/pre-sales.component';


@NgModule({
  declarations: [
    IndividualSalesComponent,
    GroupSalesComponent,
    PreSalesComponent
  ],
  imports: [
    CommonModule,
    MySalesRoutingModule
  ]
})
export class MySalesModule { }
