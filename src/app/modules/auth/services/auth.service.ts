import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, Subject } from 'rxjs';
import { HttpClient } from '@angular/common/http';

import { SnackbarService } from '../../shared/services/snackbar.service';

import { environment } from 'src/environments/environment';

import { SignupFormGroupDefinition } from '../components/signup/SignupFormGroupDefinition';
import { REGISTER_SUCCESS_MESSAGE } from '../components/signup/SignupFormConstants';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  protected readonly API_URL = environment.API_URL;

  private isLoadingSub = new Subject<boolean>();

  constructor(
    private http: HttpClient,
    private router: Router,
    private _snackbarService: SnackbarService
  ) { }

  public setLoadingStatus(status: boolean): void {
    this.isLoadingSub.next(status);
  }

  public getLoadingStatus(): Observable<boolean> {
    return this.isLoadingSub.asObservable();
  }

  public register(data: SignupFormGroupDefinition): void {
    this.http.post(`${this.API_URL}/auth/register`, data, { observe: 'response' }).subscribe({
      next: result => {
        if (result.status.toString() === '201') {
          this.router.navigate(['/auth/signin']);
          this._snackbarService.show(REGISTER_SUCCESS_MESSAGE);
          this.setLoadingStatus(false);
        }
      },
      error: error => {
        this.setLoadingStatus(false);
      }
    });
  }

  public login(data: any): void {
    this.http.put(`${this.API_URL}/auth/realms/Gothraa/protocol/openid-connect/token`, data).subscribe({
      next: result => {
        console.log(result)
      },
      error: error => {

      }
    });
  }
}