import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User, UserProfile } from '../../../services/auth.service';

@Component({
  selector: 'app-user-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './user-layout.component.html',
  styleUrl: './user-layout.component.css'
})
export class UserLayoutComponent {
  ddOpen: string | null = null;
  isProfileOpen = false;
  profileData: UserProfile | null = null;
  isProfileLoading = false;
  profileLoadError = '';
  uploadError = '';
  isUploadingImage = false;

  constructor(private authService: AuthService) {}

  toggle(menu: string): void {
    this.ddOpen = this.ddOpen === menu ? null : menu;
  }

  close(): void {
    this.ddOpen = null;
  }

  openProfile(): void {
    this.isProfileOpen = true;
    this.uploadError = '';
    this.profileLoadError = '';
    const email = this.currentUser?.email;
    if (!email) {
      this.profileLoadError = 'Current user email missing hai.';
      return;
    }

    this.isProfileLoading = true;
    this.authService.getProfile(email).subscribe({
      next: (profile) => {
        this.profileData = profile;
        if (profile.profileImageUrl) {
          this.authService.updateCurrentUserProfileImage(profile.profileImageUrl);
        }
        this.isProfileLoading = false;
      },
      error: (error: Error) => {
        this.profileLoadError = error.message || 'Profile API se data load nahi ho paya.';
        this.isProfileLoading = false;
      }
    });
  }

  closeProfile(): void {
    this.isProfileOpen = false;
    this.isProfileLoading = false;
  }

  onProfileImageSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file || !file.type.startsWith('image/')) {
      return;
    }

    const email = this.currentUser?.email;
    if (!email) {
      this.uploadError = 'Current user email missing hai.';
      input.value = '';
      return;
    }

    this.uploadError = '';
    this.isUploadingImage = true;
    this.authService.uploadProfileImage(email, file).subscribe({
      next: () => {
        this.isUploadingImage = false;
      },
      error: (error: Error) => {
        this.uploadError = error.message;
        this.isUploadingImage = false;
      }
    });
    input.value = '';
  }

  removeProfileImage(): void {
    this.authService.updateCurrentUserProfileImage(undefined);
  }

  logoutFromProfile(): void {
    this.closeProfile();
    this.authService.logout();
  }

  get currentUser(): User | null {
    return this.authService.getCurrentUser();
  }

  get profileName(): string {
    return this.profileData?.name || this.currentUser?.name || 'Raj Kumar';
  }

  get profileId(): string {
    return this.profileData?.id || this.currentUser?.id || 'N/A';
  }

  get profileEmail(): string {
    return this.profileData?.email || this.currentUser?.email || 'user@nexbank.com';
  }

  get profileRole(): 'User' | 'Admin' {
    return this.profileData?.role || this.currentUser?.role || 'User';
  }

  get profileInitials(): string {
    return this.profileData?.initials || this.currentUser?.initials || 'RK';
  }

  get profileImage(): string | undefined {
    return this.currentUser?.profileImage;
  }

  get profileStatus(): string {
    return this.profileData?.status || 'Active';
  }

  get profilePortal(): string {
    return this.profileData?.portal || 'User Dashboard';
  }

  get profileLastLogin(): string {
    return this.profileData?.lastLogin || 'Today · 2h ago';
  }
}
