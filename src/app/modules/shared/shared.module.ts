import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { LeftPanelComponent } from './layout/left-panel/left-panel.component';
import { RightPanelComponent } from './layout/right-panel/right-panel.component';

import { MatExpansionModule } from '@angular/material/expansion';

import { EnumeratePipe } from 'src/app/pipes/enumerate.pipe';

@NgModule({
  declarations: [
    LeftPanelComponent,
    RightPanelComponent,
    EnumeratePipe,
  ],
  exports: [
    EnumeratePipe
  ],
  imports: [
    CommonModule,
    RouterModule,

    MatExpansionModule,
  ]
})
export class SharedModule { }