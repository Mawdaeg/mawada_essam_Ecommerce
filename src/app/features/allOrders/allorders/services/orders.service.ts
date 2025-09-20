import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../environments/environment.development';
import { AuthService } from '../../../../core/auth/services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private http = inject(HttpClient);
  private readonly authService = inject(AuthService);

  private getHeaders(): { headers: HttpHeaders } {
    const token = this.authService.getUserId();
    return {
      headers: new HttpHeaders({
        token: token || ''
      })
    };
  }

  getUserOrders(userId: string | null): Observable<any> {
    const url = `${environment.baseUrl}orders/user/${userId}`;
    return this.http.get(url, this.getHeaders());
  }
}
