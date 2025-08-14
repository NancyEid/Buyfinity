import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsService } from '../../../services/product/products.service';
import { IProduct } from '../../../interfaces/iproduct';
import { CartService } from '../../../services/cart/cart.service';
import { WishlistService } from '../../../services/wishlist/wishlist.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService);
  private readonly cartService = inject(CartService);
  private readonly wishlistService = inject(WishlistService);

  myProducts: IProduct[] = [];
  wishlistProductIds: Set<string> = new Set();

  callProduct() {
    this.productsService.getProducts().subscribe({
      next: (res) => {
        console.log(res.data);
        this.myProducts = res.data;
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  loadWishlist() {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        console.log('Wishlist API response:', res);
        const productIds = Array.isArray(res.data) ? res.data : [];
        this.wishlistProductIds = new Set(productIds);
      },
      error: (err) => {
        console.log('Wishlist API error:', err);
        this.wishlistProductIds = new Set();
      }
    });
  }

  ngOnInit(): void {
    this.callProduct();
    this.loadWishlist();
  }

  addProductToCart(id: string): void {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        console.log(res);
        alert(res.message);
        this.cartService.cartNumber.next(res.numOfCartItems)
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  toggleWishlist(id: string): void {
    if (this.wishlistProductIds.has(id)) {
      this.wishlistService.removeWishlistItem(id).subscribe({
        next: (res) => {
          console.log(res);
          this.wishlistProductIds.delete(id);
          alert('Removed from wishlist');
        },
        error: (err) => {
          console.log(err);
        }
      });
    } else {
      this.wishlistService.addProductToWishlist(id).subscribe({
        next: (res) => {
          console.log(res);
          this.wishlistProductIds.add(id);
          alert(res.message);
        },
        error: (err) => {
          console.log(err);
        }
      });
    }
  }
}
