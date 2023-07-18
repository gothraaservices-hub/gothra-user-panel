import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RightPanelComponent } from '../shared/layout/right-panel/right-panel.component';

import { MySalesComponent } from './pages/my-sales/my-sales.component';
import { PreSalesComponent } from './pages/my-sales/pre-sales/pre-sales.component';
import { GroupSalesComponent } from './pages/my-sales/group-sales/group-sales.component';
import { GroupSettingsComponent } from './components/group-settings/group-settings.component';
import { IndividualSalesComponent } from './pages/my-sales/individual-sales/individual-sales.component';
import { IndependentDelaerApplicationFormComponent } from './pages/my-sales/individual-sales/independent-delaer-application-form/independent-delaer-application-form.component';

import { BreadcrumbResolver } from '../shared/resolvers/breadcrumb.resolver';

const routes: Routes = [
  {
    path: '',
    component: RightPanelComponent,
    data: {
      title: ['My Sales']
    },
    resolve: {
      url: BreadcrumbResolver
    },
    children: [
      {
        path: '',
        component: MySalesComponent,
        children: [
          {
            path: 'individual/:verified',
            component: IndividualSalesComponent,
            data: {
              title: ['My Sales', 'Individual']
            },
            resolve: {
              url: BreadcrumbResolver
            },
          },
          {
            path: 'group',
            component: GroupSalesComponent,
            data: {
              title: ['My Sales', 'Group']
            },
            resolve: {
              url: BreadcrumbResolver
            },
          },
          {
            path: 'pre-sales',
            component: PreSalesComponent,
            data: {
              title: ['My Sales', 'Pre Sales']
            },
            resolve: {
              url: BreadcrumbResolver
            },
          },
          {
            path: 'application',
            component: IndependentDelaerApplicationFormComponent,
            data: {
              title: ['My Sales', 'Application']
            },
            resolve: {
              url: BreadcrumbResolver
            },
          },
          {
            path: 'group-settings',
            component: GroupSettingsComponent,
            data: {
              title: ['My Sales', 'Settings']
            },
            resolve: {
              url: BreadcrumbResolver
            },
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