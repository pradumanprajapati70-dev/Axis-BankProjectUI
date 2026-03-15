import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../../services/auth.service';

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

  constructor(private authService: AuthService) {}

  toggle(menu: string): void {
    this.ddOpen = this.ddOpen === menu ? null : menu;
  }

  close(): void {
    this.ddOpen = null;
  }

  openProfile(): void {
    this.isProfileOpen = true;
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
    return this.currentUser?.name || 'System Admin';
  }

  get profileEmail(): string {
    return this.currentUser?.email || 'admin@nexbank.com';
  }

  get profileRole(): 'User' | 'Admin' {
    return this.currentUser?.role || 'Admin';
  }

  get profileInitials(): string {
    return this.currentUser?.initials || 'SA';
  }
}
