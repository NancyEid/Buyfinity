import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { jwtDecode } from "jwt-decode";
import { log } from 'console';
import { Router } from '@angular/router';


@Injectable({
  providedIn: 'root'
})
export class AuthService {
  userData: any

  constructor(private httpclient: HttpClient , private router:Router) { }

  signUp(data: object): Observable<any> {
    return this.httpclient.post('https://ecommerce.routemisr.com/api/v1/auth/signup', data)
  }

  signIn(data: object): Observable<any> {
    return this.httpclient.post('https://ecommerce.routemisr.com/api/v1/auth/signin', data)
  }

  getUserData(): void {
    this.userData = jwtDecode(localStorage.getItem('myToken')!)
    console.log(this.userData);
  }

  signOut() {
    localStorage.removeItem('myToken')
    this.userData= null
    this.router.navigate(['/login'])


  }






  // forgotPassword(email: string): Observable<any> {
  //   return this.httpclient.post('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords', { email });
  // }

  // verifyResetCode(email: string, code: string): Observable<any> {
  //   return this.httpclient.post('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode', { email, code });
  // }

  // resetPassword(email: string, code: string, newPassword: string): Observable<any> {
  //   return this.httpclient.put('https://ecommerce.routemisr.com/api/v1/auth/resetPassword', { email, code, newPassword });
  // }

  // updateLoggedUserPassword(currentPassword: string, newPassword: string): Observable<any> {
  //   return this.httpclient.put('https://ecommerce.routemisr.com/api/v1/users/changeMyPassword', { currentPassword, newPassword });
  // }

  // updateLoggedUserData(userData: any): Observable<any> {
  //   return this.httpclient.put('https://ecommerce.routemisr.com/api/v1/users/updateMe/', userData);
  // }
}
