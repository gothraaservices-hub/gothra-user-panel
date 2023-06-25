import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { LeftPanelComponent } from './layout/left-panel/left-panel.component';
import { RightPanelComponent } from './layout/right-panel/right-panel.component';
import { PanelHeaderComponent } from './components/panel-header/panel-header.component';

import { MatRadioModule } from '@angular/material/radio';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatExpansionModule } from '@angular/material/expansion';

import { NgSelectModule } from '@ng-select/ng-select';
import { NgbOffcanvasModule } from '@ng-bootstrap/ng-bootstrap';

import { EnumeratePipe } from 'src/app/pipes/enumerate.pipe';

import { AuthGuard } from '../auth/services/auth.guard';
import { SnackbarService } from './services/snackbar.service';

@NgModule({
  declarations: [
    EnumeratePipe,

    LeftPanelComponent,
    RightPanelComponent,
    PanelHeaderComponent,
  ],
  imports: [
    CommonModule,
    RouterModule,

    MatRadioModule,
    MatDialogModule,
    MatTooltipModule,
    MatSidenavModule,
    MatSnackBarModule,
    MatCheckboxModule,
    MatExpansionModule,

    NgbOffcanvasModule,
    NgSelectModule,
  ],
  exports: [
    EnumeratePipe,

    MatRadioModule,
    MatDialogModule,
    MatTooltipModule,
    MatSidenavModule,
    MatCheckboxModule,
    MatSnackBarModule,
    MatExpansionModule,

    NgbOffcanvasModule,
    NgSelectModule
  ],
  providers: [
    SnackbarService,
    AuthGuard
  ]
})
export class SharedModule { }