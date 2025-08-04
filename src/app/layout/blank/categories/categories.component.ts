import { Component, inject, Inject, OnInit } from '@angular/core';
import { CategoriesService } from '../../../services/categories/categories.service';
import { ICategory } from '../../../interfaces/icategory';

@Component({
  selector: 'app-categories',
  standalone: true,
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})

export class CategoriesComponent {

  private readonly categoriesService = inject(CategoriesService)

  myCategories: ICategory[] = []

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
  ngOnInit(): void {
    this.getCategories()

  }
}
