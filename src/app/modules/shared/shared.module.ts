import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { LeftPanelComponent } from './layout/left-panel/left-panel.component';
import { RightPanelComponent } from './layout/right-panel/right-panel.component';

import { EnumeratePipe } from 'src/app/pipes/enumerate.pipe';

@NgModule({
  declarations: [
    LeftPanelComponent,
    RightPanelComponent,

    EnumeratePipe,
    RightPanelComponent
  ],
  exports: [
    EnumeratePipe
  ],
  imports: [
    CommonModule,
    RouterModule
  ]
})
export class SharedModule { }
