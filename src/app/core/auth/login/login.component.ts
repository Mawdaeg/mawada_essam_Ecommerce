import { Component, inject } from '@angular/core';
import { FormGroup, FormControl, Validators, AbstractControl, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)
  private readonly cookieService = inject(CookieService)

  msgError: string = "";
  flag: boolean = true;
  isLoading: boolean = false;

  subscription: Subscription = new Subscription();

  loginForm: FormGroup = new FormGroup({

    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^\w{6,}$/)]),

  });



  submitForm(): void {
    if (this.loginForm.valid) {
      console.log(this.loginForm.value);

      this.subscription.unsubscribe();
      this.isLoading = true;
      this.subscription = this.authService.loginForm(this.loginForm.value).subscribe({
        next: (res) => {
          console.log(res);

          if (res.message === "success") {

            //save token
            this.cookieService.set('token', res.token)

            console.log(this.authService.decodeToken())

            setTimeout(() => {
              this.router.navigate(['/home'])
            }, 1000);

            this.isLoading = false;
          }
        },
        error: (err) => {
          console.log(err)
          this.msgError = err.error.message
          this.isLoading = false;
        }
      })
    }

  }
}
