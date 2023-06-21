import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MySalesRoutingModule } from './my-sales-routing.module';

import { SharedModule } from '../shared/shared.module';

import { MySalesComponent } from './pages/my-sales/my-sales.component';
import { PreSalesComponent } from './pages/my-sales/pre-sales/pre-sales.component';
import { GroupSalesComponent } from './pages/my-sales/group-sales/group-sales.component';
import { GroupSettingsComponent } from './components/group-settings/group-settings.component';
import { GroupSalesTableComponent } from './components/group-sales-table/group-sales-table.component';
import { IndividualSalesComponent } from './pages/my-sales/individual-sales/individual-sales.component';
import { MySalesStatHeaderComponent } from './components/my-sales-stat-header/my-sales-stat-header.component';
import { IndividualTableItemComponent } from './components/individual-table-item/individual-table-item.component';
import { GroupSalesTableItemComponent } from './components/group-sales-table-item/group-sales-table-item.component';
import { IndividualSalesTableComponent } from './components/individual-sales-table/individual-sales-table.component';
import { GroupSalesStatHeaderComponent } from './components/group-sales-stat-header/group-sales-stat-header.component';
import { IndependentDelaerApplicationFormComponent } from './pages/my-sales/individual-sales/independent-delaer-application-form/independent-delaer-application-form.component';
import { YourGroupsComponent } from './components/your-groups/your-groups.component';
import { GroupMembersTableComponent } from './components/group-members-table/group-members-table.component';

@NgModule({
  declarations: [
    MySalesComponent,
    PreSalesComponent,
    GroupSalesComponent,
    GroupSettingsComponent,
    IndividualSalesComponent,
    GroupSalesTableComponent,
    MySalesStatHeaderComponent,
    GroupSalesTableItemComponent,
    IndividualTableItemComponent,
    GroupSalesStatHeaderComponent,
    IndividualSalesTableComponent,
    IndependentDelaerApplicationFormComponent,
    YourGroupsComponent,
    GroupMembersTableComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    MySalesRoutingModule
  ]
})
export class MySalesModule { }