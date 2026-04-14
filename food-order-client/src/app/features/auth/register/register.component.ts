import { Component, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AuthService } from '../../../core/services/auth.service';

const PASSWORD_PATTERN = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^\w\s]).{8,}$/;

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatSnackBarModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);

  readonly interestsList = ['Electronics', 'Clothing', 'Books', 'Fast Food', 'Healthy Meals'];
  loading = false;
  imageError = '';
  profileImagePreview: string | null = null;
  hidePassword = true;
  hideConfirmPassword = true;

  readonly form = this.fb.group({
    fullName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.pattern(PASSWORD_PATTERN)]],
    confirmPassword: ['', [Validators.required]],
    phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    address: ['', [Validators.required, Validators.minLength(8)]],
    profileImageUrl: [''],
    gender: ['', [Validators.required]],
    interests: this.fb.array(this.interestsList.map(() => this.fb.control(false))),
    preferredContactMethod: ['Email', [Validators.required]],
    notes: ['', [Validators.required, Validators.minLength(10)]],
    referralCode: ['']
  });

  constructor(
    private readonly authService: AuthService,
    private readonly snackBar: MatSnackBar,
    private readonly router: Router
  ) {}

  get interestsControls() {
    return this.form.get('interests') as FormArray;
  }

  onProfileImageChange(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    const isValidType = ['image/png', 'image/jpeg'].includes(file.type);
    if (!isValidType) {
      this.imageError = 'Only JPG and PNG files are allowed.';
      this.form.patchValue({ profileImageUrl: '' });
      this.profileImagePreview = null;
      return;
    }

    this.imageError = '';
    this.form.patchValue({ profileImageUrl: file.name });

    const reader = new FileReader();
    reader.onload = () => {
      this.profileImagePreview = typeof reader.result === 'string' ? reader.result : null;
    };
    reader.readAsDataURL(file);
  }

  submit() {
    if (this.form.invalid || this.passwordMismatch || !this.hasSelectedInterest || this.loading || this.imageError) {
      this.form.markAllAsTouched();
      return;
    }

    const selectedInterests = this.interestsControls.controls
      .map((control, index) => (control.value ? this.interestsList[index] : null))
      .filter((item): item is string => !!item);

    const value = this.form.getRawValue();
    const payload = {
      fullName: value.fullName ?? '',
      email: value.email ?? '',
      password: value.password ?? '',
      confirmPassword: value.confirmPassword ?? '',
      phoneNumber: value.phoneNumber ?? '',
      address: value.address ?? '',
      profileImageUrl: value.profileImageUrl ?? '',
      gender: value.gender ?? '',
      preferredContactMethod: value.preferredContactMethod ?? 'Email',
      notes: value.notes ?? '',
      interests: selectedInterests
    };

    this.loading = true;
    this.authService.register(payload).subscribe({
      next: () => {
        this.loading = false;
        this.snackBar.open('Registration successful', 'Close', { duration: 2000 });
        this.router.navigate(['/menu']);
      },
      error: (error) => {
        this.loading = false;
        this.snackBar.open(error.error?.message ?? 'Registration failed', 'Close', { duration: 3000 });
      }
    });
  }

  get passwordMismatch(): boolean {
    return this.form.controls.password.value !== this.form.controls.confirmPassword.value;
  }

  get hasSelectedInterest(): boolean {
    return this.interestsControls.controls.some((control) => !!control.value);
  }
}
