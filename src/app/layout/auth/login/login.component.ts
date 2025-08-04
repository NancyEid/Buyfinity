import { AuthService } from './../../../services/auth/auth.service';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { Router, RouterLink } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})

export class LoginComponent {

  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)

  isLoading: boolean = false

  errorMsg: string = ''

  loginForm = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^[A-Z][a-z0-9]{6,}$/)]),
  })


  submitForm() {
    if (this.loginForm.valid) {
      this.isLoading = true
      this.authService.signIn(this.loginForm.value).subscribe({
        next: (res) => {
          this.isLoading = false
          this.errorMsg = ''
          console.log(res);

          localStorage.setItem('myToken', res.token)

          this.authService.getUserData()

          this.router.navigate(['/home'])
        },



        error: (err) => {
          this.isLoading = false
          console.log(err.error.message);
          this.errorMsg = err.error.message
        }
      })
    }
    else {
      this.loginForm.markAllAsTouched()
    }
  }


}

