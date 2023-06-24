import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';

import { BreadcrumbService } from '../../services/breadcrumb.service';

@Component({
  selector: 'app-panel-header',
  templateUrl: './panel-header.component.html',
  styleUrls: ['./panel-header.component.scss']
})
export class PanelHeaderComponent implements OnInit, OnDestroy {

  public breadcrumb: any[] = [];
  private breadcrumbSub: Subscription | undefined;

  constructor(
    private router: Router,
    private _breadcrumbService: BreadcrumbService,
  ) { }

  ngOnInit(): void {
    this.breadcrumb = this._breadcrumbService.getBreadcrumb();
    this.breadcrumbSub = this._breadcrumbService.getBreadcrumbUpdated().subscribe(result => {
      this.breadcrumb = result;
    });
  }

  public onBreadcrumbClick(route: string): void {
    this.router.navigate([route]);
  }

  ngOnDestroy(): void {
    this.breadcrumbSub?.unsubscribe();
  }
}