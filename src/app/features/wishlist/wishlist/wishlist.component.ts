import { Wishlist } from '../models/wishlist.interface';
import { WishlistService } from './../services/wishlist.service';
import { Component, inject } from '@angular/core';


@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css'
})
export class WishlistComponent {
  private readonly wishlistService = inject(WishlistService);

  // wishlisttDetails: Wishlist = {} as Wishlist
  wishlisttDetails: any[] = [];

  ngOnInit(): void {
    this.getLoggedUserData();
  }

  getLoggedUserData(): void {
    this.wishlistService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        console.log(res.data);

        this.wishlisttDetails = res.data;
      },
      error: (err) => {
        console.log(err)
      },
    });
  }

  removeItem(id: string): void {
    this.wishlistService.removeSpecifiWishlistItem(id).subscribe({
      next: (res) => {
        console.log(res);
        this.wishlisttDetails = res.data;
      },
      error: (err) => {
        console.log(err)
      },
    });
  }




}
