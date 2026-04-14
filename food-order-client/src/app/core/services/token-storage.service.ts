import { Injectable } from '@angular/core';
import type { AuthResponse } from '../../models/auth.models';

const AUTH_STORAGE_KEY = 'food-order-auth';

@Injectable({ providedIn: 'root' })
export class TokenStorageService {
  setAuth(auth: AuthResponse): void {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth));
  }

  getAuth(): AuthResponse | null {
    const data = localStorage.getItem(AUTH_STORAGE_KEY);
    return data ? (JSON.parse(data) as AuthResponse) : null;
  }

  clear(): void {
    localStorage.removeItem(AUTH_STORAGE_KEY);
  }

  getToken(): string | null {
    return this.getAuth()?.token ?? null;
  }
}
