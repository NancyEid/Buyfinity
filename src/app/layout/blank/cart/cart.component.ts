import { RouterLink } from '@angular/router';
import { ICart } from './../../../interfaces/icart';
import { CartService } from './../../../services/cart/cart.service';
import { Component, inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit {


  private readonly cartService = inject(CartService)

  cartDetails: ICart = {} as ICart;

  ngOnInit(): void {
    this.cartService.getLoggedUserCart().subscribe({
      next: (res) => {
        console.log(res.data)
        this.cartDetails = res.data
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  deleteItem(id: string): void {
    this.cartService.removeSpecificCartItem(id).subscribe({
      next: (res) => {
        console.log(res);
        this.cartDetails = res.data
      },
      error: (err) => {
        console.log(err);
      }
    })

  }

  updateQuantity(quantity: any, id: string): void {
    this.cartService.updateCartProductQuantity(quantity, id).subscribe({
      next: (res) => {
        console.log(res);
        this.cartDetails = res.data

      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  deleteCart(): void {
    this.cartService.clearUserCart().subscribe({
      next: (res) => {
        console.log(res);
        this.cartDetails =  {} as ICart
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}







