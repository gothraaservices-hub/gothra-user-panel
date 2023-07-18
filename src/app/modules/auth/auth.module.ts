import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthRoutingModule } from './auth-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { SharedModule } from '../shared/shared.module';

import { CarouselModule } from 'ngx-owl-carousel-o';

import { SigninComponent } from './components/signin/signin.component';
import { SignupComponent } from './components/signup/signup.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { ForgotPasswordComponent } from './components/forgot-password/forgot-password.component';
import { AuthTestimonialsComponent } from './components/auth-testimonials/auth-testimonials.component';
import { AuthTesimonitialsHeaderComponent } from './components/auth-testimonials/auth-tesimonitials-header/auth-tesimonitials-header.component';
import { AuthTesimonitialsFooterComponent } from './components/auth-testimonials/auth-tesimonitials-footer/auth-tesimonitials-footer.component';

import { RxReactiveFormsModule } from '@rxweb/reactive-form-validators';

@NgModule({
  declarations: [
    SigninComponent,
    SignupComponent,
    ResetPasswordComponent,
    ForgotPasswordComponent,
    AuthTestimonialsComponent,
    AuthTesimonitialsHeaderComponent,
    AuthTesimonitialsFooterComponent,
  ],
  imports: [
    CommonModule,
    AuthRoutingModule,
    CarouselModule,

    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    RxReactiveFormsModule
  ]
})
export class AuthModule { }
