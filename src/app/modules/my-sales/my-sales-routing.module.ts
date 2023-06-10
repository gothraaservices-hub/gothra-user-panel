import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { IndividualSalesComponent } from './pages/individual-sales/individual-sales.component';
import { RightPanelComponent } from '../shared/layout/right-panel/right-panel.component';

const routes: Routes = [
  {
    path: '',
    component: RightPanelComponent,
    children: [
      {
        path: 'individual',
        component: IndividualSalesComponent,
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MySalesRoutingModule { }