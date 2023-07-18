import { Component, OnInit } from '@angular/core';

import { LeftNavigation } from 'src/app/modules/shared/models/LeftNavigation';

import { LEFT_NAVIGATION } from 'src/app/config/left_nav';

@Component({
  selector: 'app-left-panel',
  templateUrl: './left-panel.component.html',
  styleUrls: ['./left-panel.component.scss']
})
export class LeftPanelComponent implements OnInit {

  public navigation: LeftNavigation[] = LEFT_NAVIGATION;

  constructor() { }

  ngOnInit(): void { }
}