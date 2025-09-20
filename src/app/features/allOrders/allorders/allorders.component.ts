import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { OrdersService } from './services/orders.service';
import { AuthService } from '../../../core/auth/services/auth.service';

@Component({
  selector: 'app-allorders',
  imports: [],
  templateUrl: './allorders.component.html',
  styleUrl: './allorders.component.css'
})
export class AllordersComponent {
  private readonly ordersService = inject(OrdersService);
  private readonly authService = inject(AuthService);

  orders: any[] = [];
  isLoading = false;

  ngOnInit(): void {
    this.loadUserOrders();
  }

  loadUserOrders(): void {
    const userId = this.authService.getUserId(); // جاي من decode token
    this.isLoading = true;

    this.ordersService.getUserOrders(userId).subscribe({
      next: (res) => {
        this.orders = res || []; // حسب شكل الـ response
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading user orders:', err);
        this.isLoading = false;
      }
    });
  }
}
