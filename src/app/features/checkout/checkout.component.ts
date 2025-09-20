import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { InputComponent } from "../../shared/components/input/input/input.component";
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../cart/services/cart.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  imports: [InputComponent, ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css'
})
export class CheckoutComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly cartService = inject(CartService);
  private readonly router = inject(Router);


  checkOutForm!: FormGroup;
  id: string | null = null;


  ngOnInit(): void {
    this.initForm();
    this.getCartId();
  }

  getCartId(): void {
    this.activatedRoute.paramMap.subscribe({
      next: (urlParams) => {
        this.id = urlParams.get('id')
      },
    })
  }

  initForm(): void {
    this.checkOutForm = this.fb.group({
      shippingAddress: this.fb.group({
        details: [null, [Validators.required]],
        phone: [null, [Validators.required, Validators.pattern(/^01[0125][0-9]{8}$/)]],
        city: [null, [Validators.required]]
      })
    })
  }

  submitForm(method: 'visa' | 'cash'): void {

    if (this.checkOutForm.valid) {
      const requestData = {
        shippingAddress: this.checkOutForm.value.shippingAddress,
        paymentMethod: method
      };

      if (method === 'visa') {
        this.cartService.checkOutSession(this.id, requestData).subscribe({
          next: (res) => {
            if (res.status === 'success') {
              window.open(res.session.url, '_self');
            }
          },
          error: (err) => {
            console.error("Visa checkout error:", err);
          },
        });
      }
      else if (method === 'cash') {
        this.cartService.checkoutCash(this.id, requestData).subscribe({
          next: (res) => {
            console.log("Cash payment response:", res);
            if (res.status === 'success') {
              this.router.navigate(['/allorders']);
            }
          },
          error: (err) => {
            console.error("Cash payment error:", err);
          },
        });
      }
    }
  }

}
