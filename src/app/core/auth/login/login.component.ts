import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.component.scss',
  templateUrl: './login.component.html',
})
export class Login {

  protected readonly fb = inject(FormBuilder);
  protected readonly authService = inject(AuthService);
  protected readonly router = inject(Router);

  loginForm = this.fb.group({
    username: [''],
    password: ['']
  });

  constructor() {}

  login() {

    const data = this.loginForm.value;

    this.authService.login(
      data.username!,
      data.password!
    ).subscribe({

      next: response => {

        console.log('LOGIN RESPONSE:', response);

        localStorage.setItem('token', response.token);
        localStorage.setItem('rol', response.role);
        localStorage.setItem('username', response.username);

        console.log('TOKEN GUARDADO:', response.token);
        console.log('ROL GUARDADO:', response.role);
        console.log('USERNAME GUARDADO:', response.username);

        this.redirectByRole(response.role);
      }

    });
  }

  private redirectByRole(role: string) {

    if (role === 'ADMIN') {
      this.router.navigate(['/authors']);
    } else {
      this.router.navigate(['/products']);
    }

  }
}