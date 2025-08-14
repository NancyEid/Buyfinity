import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IWishlist } from '../../../interfaces/iwishlist';
import { WishlistService } from '../../../services/wishlist/wishlist.service';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent implements OnInit {
  private readonly wishlistService = inject(WishlistService);
  wishlistDetails: IWishlist = { products: [] };

  ngOnInit(): void {
    this.loadWishlist();
  }

  loadWishlist(): void {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        console.log('Wishlist API response:', res);
        this.wishlistDetails = { products: res.data || [] };
        this.wishlistService.wishlistCount.next(res.data?.length || 0);
      },
      error: (err) => {
        console.log('Wishlist API error:', err);
        this.wishlistDetails = { products: [] };
        this.wishlistService.wishlistCount.next(0);
      }
    });
  }

  deleteItem(id: string): void {
    this.wishlistService.removeWishlistItem(id).subscribe({
      next: (res) => {
        console.log(res);
        this.wishlistDetails = { products: res.data || [] };
        this.wishlistService.wishlistCount.next(res.data?.length || 0);
      },
      error: (err) => {
        console.log(err);
      }
    });
  }

  // clearWishlist(): void {
  //   this.wishlistService.clearWishlist().subscribe({
  //     next: (res) => {
  //       console.log(res);
  //       this.wishlistDetails = { products: [] };
  //       this.wishlistService.wishlistCount.next(0);
  //     },
  //     error: (err) => {
  //       console.log(err);
  //     }
  //   });
  // }
}
