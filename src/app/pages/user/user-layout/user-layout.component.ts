import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService, User } from '../../../services/auth.service';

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
    return this.currentUser?.name || 'Raj Kumar';
  }

  get profileEmail(): string {
    return this.currentUser?.email || 'user@nexbank.com';
  }

  get profileRole(): 'User' | 'Admin' {
    return this.currentUser?.role || 'User';
  }

  get profileInitials(): string {
    return this.currentUser?.initials || 'RK';
  }
}
