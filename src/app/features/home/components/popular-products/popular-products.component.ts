
import { Component, Input, OnInit, inject } from '@angular/core';
import { Product } from '../../../../core/models/product.interface';
import { ProductsService } from '../../../../core/services/products/products.service';
import { RouterLink } from "@angular/router";
import { ToastrService } from 'ngx-toastr';
import { CartService } from '../../../cart/services/cart.service';
import { WishlistService } from '../../../wishlist/services/wishlist.service';

@Component({
  selector: 'app-popular-products',
  imports: [RouterLink],
  templateUrl: './popular-products.component.html',
  styleUrl: './popular-products.component.css'
})
export class PopularProductsComponent implements OnInit {
  private readonly productsService = inject(ProductsService)
  private readonly cartService = inject(CartService);
  private readonly toastrService = inject(ToastrService);
  private readonly wishlistService = inject(WishlistService);
  @Input() product: any;
  productList: Product[] = [];

  ngOnInit(): void {
    this.getAllProductsData();

  }

  getAllProductsData(): void {
    this.productsService.getAllProducts().subscribe({
      next: (res) => {
        console.log(res.data);
        this.productList = res.data
      },
      error: (err) => {
        console.log(err)
      }
    })
  }

  addProductItemToCart(id: string): void {
    this.cartService.addProductToCart(id).subscribe({
      next: (res) => {
        console.log(res)
        if (res.status === "success") {
          this.toastrService.success(res.message)
        }
      },
      error: (err) => {
        console.log(err)
      }

    })

  }

  addProductItemToWishlist(id: string): void {
    this.wishlistService.addProductToWishlist(id).subscribe({
      next: (res) => {
        console.log(res)
        if (res.status === "success") {
          this.toastrService.success(res.message)
        }
      },
      error: (err) => {
        console.log(err)
      }

    })

  }
}

