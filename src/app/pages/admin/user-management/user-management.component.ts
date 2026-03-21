import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import { AdminDataService, ManagedUser } from '../../../services/admin-data.service';

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent {
  private readonly adminDataService = inject(AdminDataService);

  tab: 'all' | 'new' | 'blocked' | 'premium' | 'kyc' | 'roles' = 'all';
  search = '';
  isLoading = true;
  errorMessage = '';
  busyUserId: string | null = null;

  users: ManagedUser[] = [];

  constructor() {
    this.loadUsers();
  }

  get filtered(): ManagedUser[] {
    let list = this.users;
    if (this.tab === 'new')     list = list.filter(u => u.kyc === 'Pending');
    if (this.tab === 'blocked') list = list.filter(u => u.status !== 'Active');
    if (this.tab === 'premium') list = list.filter(u => u.role === 'Premium');
    if (this.tab === 'kyc')     list = list.filter(u => u.kyc === 'Pending');
    if (this.search) {
      const q = this.search.toLowerCase();
      list = list.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.accNo.toLowerCase().includes(q));
    }
    return list;
  }

  get pendingKycCount(): number {
    return this.users.filter((user) => user.kyc === 'Pending').length;
  }

  toggleBlock(user: ManagedUser): void {
    const nextStatus: ManagedUser['status'] = user.status === 'Active' ? 'Blocked' : 'Active';
    this.busyUserId = user.id;
    this.errorMessage = '';

    this.adminDataService.updateUserStatus(user.id, nextStatus).subscribe({
      next: (updatedUser) => {
        this.users = this.users.map((item) => (item.id === updatedUser.id ? updatedUser : item));
        this.busyUserId = null;
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.busyUserId = null;
      }
    });
  }

  approveKyc(user: ManagedUser): void {
    this.busyUserId = user.id;
    this.errorMessage = '';

    this.adminDataService.approveKyc(user.id).subscribe({
      next: (updatedUser) => {
        this.users = this.users.map((item) => (item.id === updatedUser.id ? updatedUser : item));
        this.busyUserId = null;
      },
      error: (error: Error) => {
        this.errorMessage = error.message;
        this.busyUserId = null;
      }
    });
  }

  private loadUsers(): void {
    this.adminDataService
      .getUsers()
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (users) => {
          this.users = users;
        },
        error: (error: Error) => {
          this.errorMessage = error.message;
        }
      });
  }
}
