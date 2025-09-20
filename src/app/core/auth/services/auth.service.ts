import { error } from 'console';
import { JwtDecodeOptions } from './../../../../../node_modules/jwt-decode/build/cjs/index.d';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment.development';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { jwtDecode } from "jwt-decode";

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly httpClient = inject(HttpClient);
  private readonly cookieService = inject(CookieService);
  private readonly router = inject(Router);

  registerForm(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'auth/signup', data)
  }


  loginForm(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + 'auth/signin', data)
  }


  logOut(): void {
    //remove token cookies
    this.cookieService.delete('token')

    //navigateve to login 
    this.router.navigate(['/login'])
  }


  // 

  decodeToken(): any | null {
    try {
      const token = this.cookieService.get('token');
      if (!token) return null;

      const decoded: any = jwtDecode(token);
      return decoded; // بيرجع الـ payload كله
    } catch (error) {
      this.logOut();
      return null;
    }
  }

  getUserId(): string | null {
    const decoded = this.decodeToken();
    return decoded ? decoded.id : null; // حسب اسم الفيلد في التوكن (ممكن يكون _id)
  }
}
