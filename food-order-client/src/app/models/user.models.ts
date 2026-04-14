export interface UserSummary {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export interface UserProfile {
  id: string;
  fullName: string;
  email: string;
  phoneNumber: string;
  address: string;
  profileImageUrl?: string;
  gender: string;
  interests: string[];
  preferredContactMethod: string;
  notes: string;
}

export interface UpdateUserProfileRequest {
  fullName: string;
  phoneNumber: string;
  address: string;
  profileImageUrl?: string;
  gender: string;
  interests: string[];
  preferredContactMethod: string;
  notes: string;
}
