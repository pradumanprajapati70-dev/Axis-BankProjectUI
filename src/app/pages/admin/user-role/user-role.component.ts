import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AuthService, RoleLoginRecord } from '../../../services/auth.service';

@Component({
  selector: 'app-user-role',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './user-role.component.html',
  styleUrl: './user-role.component.css'
})
export class UserRoleComponent {
  showAddForm = false;
  newName = '';
  newEmail = '';
  newRole: 'User' | 'Admin' = 'User';

  constructor(private authService: AuthService) {}

  get records(): RoleLoginRecord[] {
    return this.authService.getRoleLoginHistory();
  }

  addRecord(): void {
    const email = this.newEmail.trim().toLowerCase();
    const name = this.newName.trim();
    if (!name || !email || !email.includes('@')) return;
    this.authService.addRoleLoginRecord({
      name,
      email,
      role: this.newRole
    });
    this.newName = '';
    this.newEmail = '';
    this.newRole = 'User';
    this.showAddForm = false;
  }

  openAddForm(): void {
    this.newName = '';
    this.newEmail = '';
    this.newRole = 'User';
    this.showAddForm = true;
  }

  closeAddForm(): void {
    this.showAddForm = false;
  }

  formatDate(value: string): string {
    return new Date(value).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}
