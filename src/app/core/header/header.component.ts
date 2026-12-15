import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatToolbarModule } from '@angular/material/toolbar';
import { AuthService } from '../auth/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatIconModule,
    MatToolbarModule,
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  menuOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  get role(): string | null {
    return this.authService.getRole();
  }

  isLogged(): boolean {
    return this.authService.isLogged();
  }

  get username(): string {
    return this.authService.getUsername();
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  logout(): void {

    this.authService.logout();

    this.menuOpen = false;

    this.router.navigate(['/login']);
  }
}