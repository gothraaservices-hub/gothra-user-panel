import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AuthRoutingModule } from './auth-routing.module';
import { SigninComponent } from './components/signin/signin.component';
import { SignupComponent } from './components/signup/signup.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { AuthTestimonialsComponent } from './components/auth-testimonials/auth-testimonials.component';
import { AuthTesimonitialsHeaderComponent } from './components/auth-testimonials/auth-tesimonitials-header/auth-tesimonitials-header.component';
import { AuthTesimonitialsFooterComponent } from './components/auth-testimonials/auth-tesimonitials-footer/auth-tesimonitials-footer.component';


@NgModule({
  declarations: [
    SigninComponent,
    SignupComponent,
    ResetPasswordComponent,
    ForgotPasswordComponent,
    AuthTestimonialsComponent,
    AuthTesimonitialsHeaderComponent,
    AuthTesimonitialsFooterComponent
  ],
  imports: [
    CommonModule,
    AuthRoutingModule
  ]
})
export class AuthModule { }
