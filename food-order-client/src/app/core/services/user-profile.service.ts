import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import type { UpdateUserProfileRequest, UserProfile } from '../../models/user.models';

@Injectable({ providedIn: 'root' })
export class UserProfileService {
  constructor(private readonly http: HttpClient) {}

  getProfile() {
    return this.http.get<UserProfile>(`${environment.apiUrl}/users/profile`);
  }

  updateProfile(request: UpdateUserProfileRequest) {
    return this.http.put<UserProfile>(`${environment.apiUrl}/users/profile`, request);
  }
}
