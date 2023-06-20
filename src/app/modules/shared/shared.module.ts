import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { LeftPanelComponent } from './layout/left-panel/left-panel.component';
import { RightPanelComponent } from './layout/right-panel/right-panel.component';

import { MatRadioModule } from '@angular/material/radio';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatExpansionModule } from '@angular/material/expansion';

import { EnumeratePipe } from 'src/app/pipes/enumerate.pipe';
import { PanelHeaderComponent } from './components/panel-header/panel-header.component';

@NgModule({
  declarations: [
    LeftPanelComponent,
    RightPanelComponent,
    EnumeratePipe,
    PanelHeaderComponent,
  ],
  exports: [
    EnumeratePipe,

    MatRadioModule,
    MatCheckboxModule,
    MatExpansionModule,
  ],
  imports: [
    CommonModule,
    RouterModule,

    MatRadioModule,
    MatCheckboxModule,
    MatExpansionModule,
  ]
})
export class SharedModule { }