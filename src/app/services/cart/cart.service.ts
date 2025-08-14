import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  constructor(private httpClient: HttpClient) { }

  cartNumber:BehaviorSubject<number> =new BehaviorSubject(0)
  myToken = localStorage.getItem('myToken')!

  addProductToCart(id: string): Observable<any> {
    return this.httpClient.post('https://ecommerce.routemisr.com/api/v1/cart',
      {
        "productId": id
      },
      {
        headers: {
          token: this.myToken
        }
      }
    )
  }
  getLoggedUserCart(): Observable<any> {
    return this.httpClient.get('https://ecommerce.routemisr.com/api/v1/cart',
      {
        headers: {
          token: this.myToken
        }
      }
    )
  }

  removeSpecificCartItem(id: string): Observable<any> {
    return this.httpClient.delete(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,
      {
        headers: {
          token: this.myToken
        }
      }
    )
  }

  updateCartProductQuantity(quantity: any , id:string): Observable<any> {
    return this.httpClient.put(`https://ecommerce.routemisr.com/api/v1/cart/${id}`,
      {
        "count": quantity
      },
      {
        headers: {
          token: this.myToken
        }
      }

    )
  }

    clearUserCart(): Observable<any> {
    return this.httpClient.delete(`https://ecommerce.routemisr.com/api/v1/cart/`,
      {
        headers: {
          token: this.myToken
        }
      }

    )
  }
}
