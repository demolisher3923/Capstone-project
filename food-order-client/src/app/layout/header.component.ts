import { Component, computed } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, MatToolbarModule, MatButtonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {
  readonly isLoggedIn = computed(() => this.authService.isLoggedIn());
  readonly isAdmin = computed(() => this.authService.hasRole('Admin'));
  readonly isUser = computed(() => this.authService.hasRole('User'));

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  logout() {
    this.authService.logout();
  }

  goToDashboard() {
    if (this.isAdmin()) {
      this.router.navigate(['/admin/menu']);
      return;
    }

    this.router.navigate(['/menu']);
  }
}
