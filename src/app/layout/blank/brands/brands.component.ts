import { Ibrands } from '../../../interfaces/ibrands';
import { BrandsService } from './../../../services/brands/brands.service';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-brands',
  standalone: true,
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent {
  private readonly brandsService = inject(BrandsService)

  myBrands: Ibrands[] = []

    getBrands() {
    this.brandsService.getBrands().subscribe({
      next: (res) => {
        console.log(res.data);
        this.myBrands = res.data
      },
      error: (err) => {
        console.log(err);
      }
    })
  }
  ngOnInit(): void {
    this.getBrands()

  }
}
