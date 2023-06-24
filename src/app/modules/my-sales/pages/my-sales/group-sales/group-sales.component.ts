import { Component, OnInit, ViewChild } from '@angular/core';

import { DrawerService } from 'src/app/modules/shared/services/drawer.service';

@Component({
  selector: 'app-group-sales',
  templateUrl: './group-sales.component.html',
  styleUrls: ['./group-sales.component.scss']
})
export class GroupSalesComponent implements OnInit {
  @ViewChild('drawer', { static: false })
  drawer!: HTMLElement;

  public hasGroups: boolean = true;

  constructor(
    private _drawerService: DrawerService,
  ) { }

  ngOnInit(): void { }

  public onCreateNewGroup(): void {
    this._drawerService.open(this.drawer);
  }
}