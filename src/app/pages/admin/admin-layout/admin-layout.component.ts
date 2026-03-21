import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User, UserProfile } from '../../../services/auth.service';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.css'
})
export class AdminLayoutComponent {
  ddOpen: string | null = null;
  isProfileOpen = false;
  profileData: UserProfile | null = null;

  constructor(private authService: AuthService) {}

  toggle(menu: string): void {
    this.ddOpen = this.ddOpen === menu ? null : menu;
  }

  close(): void {
    this.ddOpen = null;
  }

  openProfile(): void {
    this.isProfileOpen = true;
    const email = this.currentUser?.email;
    if (!email) {
      return;
    }

    this.authService.getProfile(email).subscribe({
      next: (profile) => {
        this.profileData = profile;
      }
    });
  }

  closeProfile(): void {
    this.isProfileOpen = false;
  }

  logoutFromProfile(): void {
    this.closeProfile();
    this.authService.logout();
  }

  get currentUser(): User | null {
    return this.authService.getCurrentUser();
  }

  get profileName(): string {
    return this.profileData?.name || this.currentUser?.name || 'System Admin';
  }

  get profileEmail(): string {
    return this.profileData?.email || this.currentUser?.email || 'admin@nexbank.com';
  }

  get profileRole(): 'User' | 'Admin' {
    return this.profileData?.role || this.currentUser?.role || 'Admin';
  }

  get profileInitials(): string {
    return this.profileData?.initials || this.currentUser?.initials || 'SA';
  }

  get profileStatus(): string {
    return this.profileData?.status || 'Active';
  }

  get profilePortal(): string {
    return this.profileData?.portal || 'Admin Dashboard';
  }

  get profileLastLogin(): string {
    return this.profileData?.lastLogin || 'Today · 2h ago';
  }
}
