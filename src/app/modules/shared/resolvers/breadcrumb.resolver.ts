import { Injectable } from '@angular/core';
import { Resolve, ActivatedRouteSnapshot } from '@angular/router';
import { Observable, of } from 'rxjs';

import { BreadcrumbService } from '../services/breadcrumb.service';

import { Breadcrumb } from '../models/Breadcrumb';

@Injectable({
  providedIn: 'root'
})
export class BreadcrumbResolver implements Resolve<boolean> {
  constructor(
    private _breadcrumbService: BreadcrumbService
  ) { }

  resolve(route: ActivatedRouteSnapshot): Observable<boolean> {
    let url = '';
    const breadcrumb: any[] = [];

    route.data['title'].forEach((item: string) => {
      const foundRoute = Breadcrumb.find(breadcrum => breadcrum.title === item);
      url = `${url}/${foundRoute?.route}`;

      breadcrumb.push({
        breadcrumb: foundRoute?.title,
        route: url
      })
    });

    this._breadcrumbService.setBreadcrumb(breadcrumb);

    return of(true);
  }
}