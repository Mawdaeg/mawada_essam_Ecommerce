import { Brand } from '../../core/models/brand.interface';
import { BrandsService } from './../../core/services/brands/brands.service';
import { Component, inject } from '@angular/core';


@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.css'
})
export class BrandsComponent {
  private readonly brandsService = inject(BrandsService)
  brandstList: Brand[] = [];

  ngOnInit(): void {
    this.getAllBrandsData()
  }

  getAllBrandsData(): void {
    this.brandsService.getAllBrands().subscribe({
      next: (res) => {
        console.log(res.data);
        this.brandstList = res.data
      },
      error: (err) => {
        console.log(err)
      }
    })
  }
}
