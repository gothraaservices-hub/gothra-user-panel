import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, Subject } from 'rxjs';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';

import { SnackbarService } from '../../shared/services/snackbar.service';

import { environment } from 'src/environments/environment';

import { SignupFormGroupDefinition } from '../components/signup/SignupFormGroupDefinition';
import { LoginResponse } from '../models/LoginServiceResponse';

import { REGISTER_SUCCESS_MESSAGE } from '../components/signup/SignupFormConstants';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  protected readonly API_URL = environment.API_URL;
  protected readonly AUTH_API_URL = environment.AUTH_API_URL;

  private isAuthenticated: boolean = false;
  private token: string | null = '';
  private tokenTimer: any;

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

  public getIsAuth(): boolean {
    return this.isAuthenticated;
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
        this._snackbarService.show(error.errors.userData[0]);
      }
    });
  }

  public login(data: HttpParams): void {
    this.setLoadingStatus(true);
    const headers = new HttpHeaders().set('Content-Type', 'application/x-www-form-urlencoded');

    this.http.post<LoginResponse>(`${this.AUTH_API_URL}/auth/realms/Gothraa/protocol/openid-connect/token`, data.toString(), { headers: headers }).subscribe({
      next: (result: LoginResponse) => {
        const now = new Date();
        const expirationDate = new Date(now.getTime() + result.expires_in * 1000);

        this.isAuthenticated = true;

        this.saveAuthData(result.access_token, expirationDate);
        this.router.navigate(['/my-sales/individual/false']);
        this.setLoadingStatus(false);
        this._snackbarService.show('Welcome to Gothraa!');
      },
      error: error => {
        this.setLoadingStatus(false);
        this._snackbarService.show(error.error.error_description);
      }
    });
  }

  private saveAuthData(token: string, expirationDate: Date): void {
    localStorage.setItem('token', token);
    localStorage.setItem('expiration', expirationDate.toISOString());
  }

  private clearAuthData(): void {
    localStorage.clear();
  }

  public autoAuthUser(): void {
    const authData = this.getAuthData();

    if (!authData) {
      return;
    }

    const now = new Date();
    const expiresIn = authData.expiration.getTime() - now.getTime();

    if (expiresIn > 0) {
      this.token = authData.token;
      this.isAuthenticated = true;

      this.setAuthTimer(expiresIn / 1000);
    } else {
      this.clearAuthData();
    }
  }

  private setAuthTimer(expiresIn: number): void {
    this.tokenTimer = setTimeout(() => {
      this.logout();
    }, expiresIn * 1000);
  }

  private getAuthData(): any {
    const token = localStorage.getItem('token');
    const expirationDate = localStorage.getItem('expiration');

    if (!token || !expirationDate) {
      return;
    }

    return {
      token: token,
      expiration: new Date(expirationDate)
    }
  }

  public logout(): void {
    this.token = null;
    this.isAuthenticated = false;

    this.clearAuthData();
    clearTimeout(this.tokenTimer);

    this.router.navigate(['/auth/signin']);
    this._snackbarService.show('See you soon!');
  }
}