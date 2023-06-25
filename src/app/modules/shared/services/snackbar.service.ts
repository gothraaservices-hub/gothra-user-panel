import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnackbarService {

  constructor(
    private snackbar: MatSnackBar
  ) { }

  public show(message: string): void {
    this.snackbar.open(message, 'Dismiss', {
      duration: 5000,
    });
  }
}
