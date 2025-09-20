import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class WishlistService {
  private readonly httpClient = inject(HttpClient);
  private readonly cookieService = inject(CookieService);

  myHeaders = {
    headers: new HttpHeaders({
      token: this.cookieService.get('token')
    })
  };

  addProductToWishlist(id: string): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'wishlist',
      {
        "productId": id,
      },
      this.myHeaders
    );
  }

  getLoggedUserWishlist(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + 'wishlist',

      this.myHeaders
    )
  }

  removeSpecifiWishlistItem(id: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `wishlist/${id}`, this.myHeaders);
  }

  updateWishlistCount(id: string, count: number): Observable<any> {
    return this.httpClient.put(environment.baseUrl + `wishlist/${id}`,

      {
        count: count,
      },
      this.myHeaders
    );
  }

}
