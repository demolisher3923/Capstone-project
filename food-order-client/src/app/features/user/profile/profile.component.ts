import { Component, OnInit, inject } from '@angular/core';
import { FormArray, FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatRadioModule } from '@angular/material/radio';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UserProfileService } from '../../../core/services/user-profile.service';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCheckboxModule,
    MatRadioModule,
    MatSnackBarModule
  ],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.scss'
})
export class ProfileComponent implements OnInit {
  private readonly fb = inject(FormBuilder);

  readonly interestsList = ['Electronics', 'Clothing', 'Books', 'Fast Food', 'Healthy Meals'];
  loading = false;
  saving = false;
  imageError = '';
  profileImagePreview: string | null = null;

  readonly form = this.fb.group({
    fullName: ['', [Validators.required]],
    email: [{ value: '', disabled: true }],
    phoneNumber: ['', [Validators.required, Validators.pattern(/^\d{10}$/)]],
    address: ['', [Validators.required, Validators.minLength(8)]],
    profileImageUrl: [''],
    gender: ['', [Validators.required]],
    interests: this.fb.array(this.interestsList.map(() => this.fb.control(false))),
    preferredContactMethod: ['Email', [Validators.required]],
    notes: ['', [Validators.required, Validators.minLength(10)]]
  });

  constructor(
    private readonly userProfileService: UserProfileService,
    private readonly snackBar: MatSnackBar
  ) {}

  get interestsControls() {
    return this.form.get('interests') as FormArray;
  }

  get hasSelectedInterest(): boolean {
    return this.interestsControls.controls.some((control) => !!control.value);
  }

  get displayName(): string {
    return this.form.getRawValue().fullName || 'User';
  }

  get displayEmail(): string {
    return this.form.getRawValue().email || '';
  }

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.loading = true;
    this.userProfileService.getProfile().subscribe({
      next: (profile) => {
        const selected = new Set(profile.interests || []);
        this.form.patchValue({
          fullName: profile.fullName,
          email: profile.email,
          phoneNumber: profile.phoneNumber,
          address: profile.address,
          profileImageUrl: profile.profileImageUrl || '',
          gender: profile.gender,
          preferredContactMethod: profile.preferredContactMethod,
          notes: profile.notes
        });

        this.interestsControls.controls.forEach((control, index) => {
          control.setValue(selected.has(this.interestsList[index]));
        });

        this.profileImagePreview = this.resolveProfileImage(profile.profileImageUrl, profile.fullName);
        this.form.markAsPristine();
        this.loading = false;
      },
      error: (error) => {
        this.loading = false;
        this.snackBar.open(error.error?.message ?? 'Could not load profile.', 'Close', { duration: 2500 });
      }
    });
  }

  onProfileImageChange(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) {
      return;
    }

    const isValidType = ['image/png', 'image/jpeg'].includes(file.type);
    if (!isValidType) {
      this.imageError = 'Only JPG and PNG files are allowed.';
      return;
    }

    this.imageError = '';

    const reader = new FileReader();
    reader.onload = () => {
      const imageData = typeof reader.result === 'string' ? reader.result : '';
      this.profileImagePreview = imageData;
      this.form.patchValue({ profileImageUrl: imageData });
    };
    reader.readAsDataURL(file);
  }

  save(): void {
    if (this.form.invalid || !this.hasSelectedInterest || this.imageError || this.saving) {
      this.form.markAllAsTouched();
      return;
    }

    const selectedInterests = this.interestsControls.controls
      .map((control, index) => (control.value ? this.interestsList[index] : null))
      .filter((item): item is string => !!item);

    const value = this.form.getRawValue();

    this.saving = true;
    this.userProfileService
      .updateProfile({
        fullName: value.fullName ?? '',
        phoneNumber: value.phoneNumber ?? '',
        address: value.address ?? '',
        profileImageUrl: value.profileImageUrl ?? '',
        gender: value.gender ?? '',
        preferredContactMethod: value.preferredContactMethod ?? 'Email',
        notes: value.notes ?? '',
        interests: selectedInterests
      })
      .subscribe({
        next: (profile) => {
          this.saving = false;
          this.profileImagePreview = this.resolveProfileImage(profile.profileImageUrl, profile.fullName);
          this.snackBar.open('Profile updated successfully.', 'Close', { duration: 2000 });
        },
        error: (error) => {
          this.saving = false;
          this.snackBar.open(error.error?.message ?? 'Could not update profile.', 'Close', { duration: 2500 });
        }
      });
  }

  cancel(): void {
    this.imageError = '';
    this.loadProfile();
  }

  private resolveProfileImage(image: string | undefined, fullName: string): string {
    if (image && (image.startsWith('http://') || image.startsWith('https://') || image.startsWith('data:image/'))) {
      return image;
    }

    return `https://ui-avatars.com/api/?name=${encodeURIComponent(fullName)}&background=1f6f78&color=ffffff&size=180`;
  }
}
