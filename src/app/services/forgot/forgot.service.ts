import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ForgotService {

  constructor(private httpclient: HttpClient) { }

  forgotPass(data:any):Observable<any>{
    return this.httpclient.post('https://ecommerce.routemisr.com/api/v1/auth/forgotPasswords',data)
  }

    verifyResetCode(data:any):Observable<any>{
    return this.httpclient.post('https://ecommerce.routemisr.com/api/v1/auth/verifyResetCode',data)
  }

    resetPass(data:any):Observable<any>{
    return this.httpclient.put('https://ecommerce.routemisr.com/api/v1/auth/resetPassword',data)
  }
}
