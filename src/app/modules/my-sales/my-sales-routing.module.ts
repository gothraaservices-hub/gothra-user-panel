import { NgModule } from '@angular/core';
import { ChildActivationEnd, RouterModule, Routes } from '@angular/router';

import { RightPanelComponent } from '../shared/layout/right-panel/right-panel.component';

import { MySalesComponent } from './pages/my-sales/my-sales.component';
import { PreSalesComponent } from './pages/my-sales/pre-sales/pre-sales.component';
import { GroupSalesComponent } from './pages/my-sales/group-sales/group-sales.component';
import { GroupSettingsComponent } from './components/group-settings/group-settings.component';
import { IndividualSalesComponent } from './pages/my-sales/individual-sales/individual-sales.component';
import { IndependentDelaerApplicationFormComponent } from './pages/my-sales/individual-sales/independent-delaer-application-form/independent-delaer-application-form.component';

const routes: Routes = [
  {
    path: '',
    component: RightPanelComponent,
    children: [
      {
        path: '',
        component: MySalesComponent,
        children: [
          {
            path: 'individual/:verified',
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
          {
            path: 'application',
            component: IndependentDelaerApplicationFormComponent,
          },
          {
            path: 'group-settings',
            component: GroupSettingsComponent
          }
        ]
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MySalesRoutingModule { }