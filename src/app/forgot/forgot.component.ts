import { ForgotService } from './../services/forgot/forgot.service';
import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { emit } from 'process';
import { log } from 'console';
import { AuthService } from '../services/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './forgot.component.html',
  styleUrl: './forgot.component.scss'
})
export class ForgotComponent {

  private readonly forgotService = inject(ForgotService)
  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)

  isLoading: boolean = false

  step: number = 1
  forgotPassForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required])
  })

  verifyCodeForm: FormGroup = new FormGroup({
    resetCode: new FormControl(null, [Validators.required])
  })

  resetPassForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required]),
    newPassword: new FormControl(null, [Validators.required])

  })

  forgotPass() {
    this.isLoading = true
    this.forgotService.forgotPass(this.forgotPassForm.value).subscribe({
      next: (res) => {
        this.isLoading = false
        console.log(res);

        if (res.statusMsg == 'success') {
          this.step = 2
        }
      },
      error: (err) => {
        this.isLoading = false
        console.log(err);
      }
    })
  }

  verifyCode() {
    this.isLoading = true
    this.forgotService.verifyResetCode(this.verifyCodeForm.value).subscribe({
      next: (res) => {
        this.isLoading = false
        console.log(res);

        if (res.status == 'Success') {
          this.step = 3
        }
      },
      error: (err) => {
        this.isLoading = false
        console.log(err);
      }
    })
  }

  resetPass() {
    this.isLoading = true
    this.forgotService.resetPass(this.resetPassForm.value).subscribe({
      next: (res) => {
        this.isLoading = false
        console.log(res);

        localStorage.setItem('myToken', res.token)

        this.authService.getUserData()

        this.router.navigate(['/home'])
      },
      error: (err) => {
        this.isLoading = false
        console.log(err);
      }
    })
  }
}



