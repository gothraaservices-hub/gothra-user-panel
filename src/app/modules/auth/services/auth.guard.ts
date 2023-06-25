import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { Observable } from 'rxjs';

import { AuthService } from './auth.service';
import { SnackbarService } from '../../shared/services/snackbar.service';

@Injectable({ providedIn: 'root' })
export class AuthGuard implements CanActivate {

    constructor(
        private _authService: AuthService,
        private _snackbarService: SnackbarService,
        private router: Router,
    ) { }

    canActivate(): boolean | Observable<boolean> | Promise<boolean> {
        const isAuth = this._authService.getIsAuth();

        if (!isAuth) {
            this.router.navigate(['/auth/signin']);
            this._snackbarService.show('Please sign in to view this page');
        }

        return true;
    }
}