import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class BreadcrumbService {

  private breadcrumb: any[] = [];
  private breadcrumbSub = new Subject<any[]>();

  constructor() { }

  public setBreadcrumb(breadcrumb: any[]): void {
    this.breadcrumb = breadcrumb;
    this.breadcrumbSub.next(this.breadcrumb);
  }

  public getBreadcrumbUpdated(): Observable<any[]> {
    return this.breadcrumbSub.asObservable();
  }

  public getBreadcrumb(): any[] {
    return this.breadcrumb;
  }
}