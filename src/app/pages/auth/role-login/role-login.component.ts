import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService, User } from '../../../services/auth.service';

@Component({
  selector: 'app-role-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-login.component.html',
  styleUrl: './role-login.component.css'
})
export class RoleLoginComponent implements OnInit, OnDestroy {
  selectedRole: 'User' | 'Admin' = 'User';
  email = '';
  password = '';
  showPassword = false;
  isLoading = false;
  errorMessage = '';
  showSuccess = false;
  redirectProgress = 0;
  successToken = '';
  successUser: User | null = null;
  private redirectTimer: ReturnType<typeof setInterval> | null = null;

  private readonly demoUsers = {
    'user@nexbank.com': {
      password: 'User@123',
      name: 'Raj Kumar',
      role: 'User' as const,
      initials: 'RK'
    },
    'admin@nexbank.com': {
      password: 'Admin@123',
      name: 'System Admin',
      role: 'Admin' as const,
      initials: 'SA'
    }
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const role = this.authService.getUserRole();
    if (role === 'Admin') {
      this.router.navigate(['/admin']);
    } else if (role === 'User') {
      this.router.navigate(['/user/dashboard']);
    }
  }

  ngOnDestroy(): void {
    this.clearRedirectTimer();
  }

  switchRole(role: 'User' | 'Admin'): void {
    this.selectedRole = role;
    this.errorMessage = '';
    this.showPassword = false;
    this.isLoading = false;
  }

  fillDemo(): void {
    if (this.selectedRole === 'Admin') {
      this.email = 'admin@nexbank.com';
      this.password = 'Admin@123';
      return;
    }
    this.email = 'user@nexbank.com';
    this.password = 'User@123';
  }

  fillDemoField(field: 'email' | 'pass'): void {
    if (field === 'email') {
      this.email = this.selectedRole === 'Admin' ? 'admin@nexbank.com' : 'user@nexbank.com';
      return;
    }
    this.password = this.selectedRole === 'Admin' ? 'Admin@123' : 'User@123';
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  login(): void {
    this.errorMessage = '';
    const normalizedEmail = this.email.trim().toLowerCase();

    if (!normalizedEmail) {
      this.showError('Email address daalna zaroori hai.');
      return;
    }
    if (!this.password) {
      this.showError('Password daalna zaroori hai.');
      return;
    }
    if (!normalizedEmail.includes('@')) {
      this.showError('Valid email format daalna zaroori hai.');
      return;
    }

    this.isLoading = true;
    setTimeout(() => {
      const account = this.demoUsers[normalizedEmail as keyof typeof this.demoUsers];
      if (!account) {
        this.showError('Yeh email registered nahi hai. Please check karein.');
        return;
      }
      if (account.password !== this.password) {
        this.showError('Password galat hai. Please dobara try karein.');
        return;
      }
      if (account.role !== this.selectedRole) {
        this.showError(
          account.role === 'Admin'
            ? 'Yeh Admin account hai. "Admin" tab se login karein.'
            : 'Yeh User account hai. "User" tab se login karein.'
        );
        return;
      }

      const user: User = {
        email: normalizedEmail,
        name: account.name,
        role: account.role,
        initials: account.initials
      };
      this.isLoading = false;
      this.successUser = user;
      this.successToken = this.createMockToken(user);
      this.showSuccess = true;
      this.startAutoRedirect();
    }, 1200);
  }

  enterDashboard(): void {
    if (!this.successUser) return;
    this.clearRedirectTimer();
    this.authService.login(this.successUser);
  }

  goBackToLogin(): void {
    this.clearRedirectTimer();
    this.showSuccess = false;
    this.redirectProgress = 0;
    this.successUser = null;
    this.successToken = '';
    this.errorMessage = '';
    this.password = '';
    this.showPassword = false;
    this.isLoading = false;
  }

  private showError(message: string): void {
    this.errorMessage = message;
    this.isLoading = false;
  }

  private startAutoRedirect(): void {
    this.clearRedirectTimer();
    this.redirectProgress = 0;
    this.redirectTimer = setInterval(() => {
      this.redirectProgress += 2.5;
      if (this.redirectProgress >= 100) {
        this.redirectProgress = 100;
        this.enterDashboard();
      }
    }, 100);
  }

  private clearRedirectTimer(): void {
    if (this.redirectTimer) {
      clearInterval(this.redirectTimer);
      this.redirectTimer = null;
    }
  }

  private createMockToken(user: User): string {
    const payload = btoa(JSON.stringify({ sub: user.email, role: user.role, exp: Date.now() + 3600000 })).replace(/=/g, '');
    return `eyJhbGciOiJIUzI1NiJ9.${payload}.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c`;
  }
}
