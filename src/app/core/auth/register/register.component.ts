import { AuthService } from '../services/auth.service';
import { Component, inject } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms'
import { Router } from '@angular/router';
import { error } from 'console';



@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  private readonly authService = inject(AuthService)
  private readonly router = inject(Router)
  msgError: string = "";
  flag: boolean = true;
  isLoading: boolean = false;

  registerForm: FormGroup = new FormGroup({
    name: new FormControl(null, [Validators.required, Validators.minLength(2), Validators.maxLength(20)]),
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^\w{6,}$/)]),
    rePassword: new FormControl(null, [Validators.required, Validators.pattern(/^\w{6,}$/)]),
    phone: new FormControl(null, [Validators.required, Validators.pattern(/^01[0125]\d{8}$/)]),
  }, { validators: this.confirmPassword });

  confirmPassword(group: AbstractControl) {
    let password = group.get('password')?.value
    let rePassword = group.get('rePassword')?.value

    if (password === rePassword) {
      return null
    } else {
      return { mismatch: true }
    }
  }



  submitForm(): void {
    if (this.registerForm.valid) {
      console.log(this.registerForm.value);
      this.isLoading = true;
      this.authService.registerForm(this.registerForm.value).subscribe({
        next: (res) => {
          console.log(res);

          if (res.message === "success") {
            setTimeout(() => {
              this.router.navigate(['/login'])
            }, 1000);

            this.isLoading = false;
          }
        },
        error: (err) => {
          console.log(err)
          this.msgError = err.error.message
          this.isLoading = false;
        },
      });
    }
    else {
      // show all errors
      this.registerForm.setErrors({ mismatch: true });
      this.registerForm.markAllAsTouched();
    }

  }

}
