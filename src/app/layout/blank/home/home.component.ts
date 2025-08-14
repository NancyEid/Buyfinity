import { CartService } from './../../../services/cart/cart.service';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { ProductsService } from '../../../services/product/products.service';
import { IProduct } from '../../../interfaces/iproduct';
import { CategoriesService } from '../../../services/categories/categories.service';
import { ICategory } from '../../../interfaces/icategory';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CarouselModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {

  private readonly productsService = inject(ProductsService)
  private readonly categoriesService = inject(CategoriesService)
  private readonly cartService = inject(CartService)



  myProducts: IProduct[] = []
  myCategories: ICategory[] = []

  customOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
      400: {
        items: 2
      },
      740: {
        items: 3
      },
      940: {
        items: 7
      }
    },
    nav: true
  }

  NewCustomOptions: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: true,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    items: 1,
    nav: true
  }

  ngOnInit(): void {
    this.callProduct()
    this.getCategories()

  }

  callProduct() {
    this.productsService.getProducts().subscribe({

      next: (res) => {
        console.log(res.data);
        this.myProducts = res.data
      },
      error: (err) => {
        console.log(err);
      }
    }
    )
  }

  getCategories() {
    this.categoriesService.getCategories().subscribe({
      next: (res) => {
        console.log(res.data);
        this.myCategories = res.data
      },
      error: (err) => {
        console.log(err);
      }
    })
  }

  addProductToCart(id: string): void {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        console.log(res);
        alert(res.message)
        this.cartService.cartNumber.next(res.numOfCartItems)

      },
      error: (err) => {
        console.log(err);
      }
    })
  }

}
