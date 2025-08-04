import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IWishlist } from '../../../interfaces/iwishlist';
import { WishlistService } from '../../../services/wishlist/wishlist.service';
import { ProductsService } from '../../../services/product/products.service';
import { forkJoin, Observable } from 'rxjs';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent implements OnInit {
  private readonly wishlistService = inject(WishlistService);
  private readonly productsService = inject(ProductsService);
  wishlistDetails: IWishlist = {} as IWishlist;

  ngOnInit(): void {
    this.loadWishlist();
  }

  loadWishlist(): void {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        console.log('Wishlist API response:', res);
        const productIds = Array.isArray(res.data) ? res.data : [];
        this.wishlistDetails.productIds = productIds;
        if (productIds.length > 0) {
          // Fetch product details for each ID
          const productObservables: Observable<any>[] = productIds.map((id: string) =>
            this.productsService.getSpeceficProduct(id)
          );
          forkJoin(productObservables).subscribe({
            next: (products: any[]) => {
              this.wishlistDetails.products = products.map(product => ({
                _id: product.data._id as string,
                title: product.data.title as string,
                imageCover: product.data.imageCover as string,
                price: product.data.price as number
              }));
              console.log('Wishlist products:', this.wishlistDetails.products);
            },
            error: (err) => {
              console.log('Error fetching product details:', err);
              this.wishlistDetails.products = [];
            }
          });
        } else {
          this.wishlistDetails.products = [];
        }
      },
      error: (err) => {
        console.log('Wishlist API error:', err);
        this.wishlistDetails = { productIds: [], products: [] };
      }
    });
  }

  deleteItem(id: string): void {
    this.wishlistService.removeWishlistItem(id).subscribe({
      next: (res) => {
        console.log(res);
        this.loadWishlist(); // Reload wishlist to refresh products
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  clearWishlist(): void {
    this.wishlistService.clearWishlist().subscribe({
      next: (res) => {
        console.log(res);
        this.wishlistDetails = { productIds: [], products: [] };
      },
      error: (err) => {
        console.log(err);
      }
    });
  }
}
