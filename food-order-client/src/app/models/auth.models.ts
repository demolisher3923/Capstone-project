export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber: string;
  address: string;
  profileImageUrl?: string;
  gender: string;
  interests: string[];
  preferredContactMethod: string;
  notes: string;
}

export interface AuthResponse {
  userId: string;
  fullName: string;
  email: string;
  role: 'Admin' | 'User';
  token: string;
  expiresAt: string;
}
