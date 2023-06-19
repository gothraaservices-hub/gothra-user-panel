import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndividualSalesComponent } from './pages/individual-sales/individual-sales.component';
import { RightPanelComponent } from '../shared/layout/right-panel/right-panel.component';
import { GroupSalesComponent } from './pages/group-sales/group-sales.component';
import { PreSalesComponent } from './pages/pre-sales/pre-sales.component';

const routes: Routes = [
  {
    path: '',
    component: RightPanelComponent,
    children: [
      {
        path: 'individual',
        component: IndividualSalesComponent,
      },
      {
        path: 'group',
        component: GroupSalesComponent,
      },
      {
        path: 'pre-sales',
        component: PreSalesComponent,
      },
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MySalesRoutingModule { }