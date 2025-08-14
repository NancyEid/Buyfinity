import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../../../../services/product/products.service';
import { IProduct } from '../../../../interfaces/iproduct';
import { CartService } from '../../../../services/cart/cart.service';


@Component({
  selector: 'app-details',
  standalone: true,
  imports: [],
  templateUrl: './details.component.html',
  styleUrl: './details.component.scss'
})
export class DetailsComponent implements OnInit {

  private readonly activatedRoute = inject(ActivatedRoute)
  private readonly productsService = inject(ProductsService)
    private readonly cartService = inject(CartService)


  prodID: any;
  prodData:IProduct | null =null

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (res) => {
        this.prodID = res.get('id')
        this.productsService.getSpeceficProduct(this.prodID).subscribe({
          next: (res) => {
            this.prodData= res.data
            console.log(this.prodData);
          },
          error:(err)=>{
            console.log(err);
          }
        })
      }
    })
  }

    addProductToCart(id: string): void {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        console.log(res);
        alert(res.message)
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
}
