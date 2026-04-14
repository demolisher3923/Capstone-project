import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatSnackBarModule
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  loading = false;
  hidePassword = true;

  constructor(
    private readonly authService: AuthService,
    private readonly snackBar: MatSnackBar,
    private readonly router: Router
  ) {}

  submit() {
    if (this.form.invalid || this.loading) {
      return;
    }

    this.loading = true;
    this.authService.login(this.form.getRawValue() as { email: string; password: string }).subscribe({
      next: (response) => {
        this.loading = false;
        this.snackBar.open('Login successful', 'Close', { duration: 2000 });
        this.router.navigate([response.role === 'Admin' ? '/admin/menu' : '/menu']);
      },
      error: (error) => {
        this.loading = false;
        this.snackBar.open(error.error?.message ?? 'Login failed', 'Close', { duration: 3000 });
      }
    });
  }
}
