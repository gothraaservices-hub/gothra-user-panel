import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';

import { RxFormBuilder, RxFormGroup } from '@rxweb/reactive-form-validators';

import { AuthService } from '../../services/auth.service';

import { SignupFormGroupDefinition } from './SignupFormGroupDefinition';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.scss']
})
export class SignupComponent implements OnInit, OnDestroy {

  public isLoading: boolean = false;
  public form!: RxFormGroup;

  private isLoadingSub: Subscription | undefined;

  constructor(
    private formBuilder: RxFormBuilder,
    private _authService: AuthService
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
    const signupFormGroup = new SignupFormGroupDefinition();
    this.form = this.formBuilder.formGroup(signupFormGroup) as RxFormGroup;
  }

  public onSubmit(): void {
    if (this.form.value) {
      this._authService.setLoadingStatus(true);
      this._authService.register(this.form.value)
    }
  }

  ngOnDestroy(): void {
    this.isLoadingSub?.unsubscribe();
  }
}