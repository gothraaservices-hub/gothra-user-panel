import { Component, OnInit, ViewChild } from '@angular/core';

import { DrawerService } from 'src/app/modules/shared/services/drawer.service';

@Component({
  selector: 'app-group-settings',
  templateUrl: './group-settings.component.html',
  styleUrls: ['./group-settings.component.scss']
})
export class GroupSettingsComponent implements OnInit {
  @ViewChild('drawer', { static: false })
  drawer!: HTMLElement;

  constructor(
    private _drawerService: DrawerService,
  ) { }

  ngOnInit(): void { }

  public onCreateNewGroup(): void {
    this._drawerService.open(this.drawer);
  }

  public onAddNewMember(event: any): void {
    if (event) this._drawerService.open(this.drawer);
  }
}