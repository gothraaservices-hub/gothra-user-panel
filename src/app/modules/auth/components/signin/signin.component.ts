import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

import { SigninFormGroupDefinition } from './SigninFormGroupDefinition';
import { AuthService } from '../../services/auth.service';

import { RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';

import { Login } from '../../models/Login';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.scss']
})
export class SigninComponent implements OnInit, OnDestroy {

  public isLoading: boolean = false;
  public form!: RxFormGroup;

  private isLoadingSub: Subscription | undefined;

  constructor(
    private formBuilder: RxFormBuilder,
    private _authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.initForm();
    this.isLoadingSub = this._authService.getLoadingStatus().subscribe(result => {
      this.isLoading = result;

      if (this.isLoading) this.form.disable()
      else this.form.enable();
    });
  }

  private initForm(): void {
    const signinFormGroupDefinition = new SigninFormGroupDefinition();
    this.form = this.formBuilder.formGroup(signinFormGroupDefinition) as RxFormGroup;
  }

  public onSubmit(): void {
    if (this.form.valid) {
      this._authService.login(Login.payload(this.form.value));
    }
  }

  ngOnDestroy(): void {
    this.isLoadingSub?.unsubscribe();
  }
}