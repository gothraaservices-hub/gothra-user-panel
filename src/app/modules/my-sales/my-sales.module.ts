import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MySalesRoutingModule } from './my-sales-routing.module';

import { SharedModule } from '../shared/shared.module';

import { MySalesComponent } from './pages/my-sales/my-sales.component';
import { PreSalesComponent } from './pages/my-sales/pre-sales/pre-sales.component';
import { GroupSalesComponent } from './pages/my-sales/group-sales/group-sales.component';
import { IndividualSalesComponent } from './pages/my-sales/individual-sales/individual-sales.component';
import { IndependentDelaerApplicationFormComponent } from './pages/my-sales/individual-sales/independent-delaer-application-form/independent-delaer-application-form.component';

@NgModule({
  declarations: [
    IndividualSalesComponent,
    GroupSalesComponent,
    PreSalesComponent,
    MySalesComponent,
    IndependentDelaerApplicationFormComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    MySalesRoutingModule
  ]
})
export class MySalesModule { }