import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EnumeratePipe } from 'src/app/pipes/enumerate.pipe';

@NgModule({
  declarations: [
    EnumeratePipe
  ],
  exports: [
    EnumeratePipe
  ],
  imports: [
    CommonModule
  ]
})
export class SharedModule { }
