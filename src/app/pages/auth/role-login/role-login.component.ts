import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { finalize } from 'rxjs';
import { AppConfigService } from '../../../services/app-config.service';
import { AuthService, User } from '../../../services/auth.service';

@Component({
  selector: 'app-role-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './role-login.component.html',
  styleUrl: './role-login.component.css'
})
export class RoleLoginComponent implements OnInit, OnDestroy {
  authMode: 'login' | 'register' = 'login';
  selectedRole: 'User' | 'Admin' = 'User';
  email = 'user@nexbank.com';
  password = 'User@123';
  showPassword = false;
  isLoading = false;
  errorMessage = '';
  showSuccess = false;
  redirectProgress = 0;
  successToken = '';
  successUser: User | null = null;
  private redirectTimer: ReturnType<typeof setInterval> | null = null;
  readonly apiBaseUrl: string;
  readonly loginEndpoint: string;
  readonly registerEndpoint: string;

  constructor(
    private authService: AuthService,
    private router: Router,
    appConfigService: AppConfigService
  ) {
    this.apiBaseUrl = appConfigService.apiBaseUrl;
    this.loginEndpoint = appConfigService.endpoints.login;
    this.registerEndpoint = appConfigService.endpoints.register;
  }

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

  switchMode(mode: 'login' | 'register'): void {
    this.authMode = mode;
    this.errorMessage = '';
    this.showSuccess = false;
    this.successUser = null;
    this.successToken = '';
    this.redirectProgress = 0;
    this.clearRedirectTimer();
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  submitAuth(): void {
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
    const request = {
        email: normalizedEmail,
        password: this.password,
        role: this.selectedRole
      };

    const authRequest = this.authMode === 'login'
      ? this.authService.login(request)
      : this.authService.register(request);

    authRequest
      .pipe(finalize(() => (this.isLoading = false)))
      .subscribe({
        next: (user) => {
          this.successUser = user;
          this.successToken = this.authService.getAccessToken() ?? '';
          this.showSuccess = true;
          this.startAutoRedirect();
        },
        error: (error: Error) => {
          this.showError(
            error.message || (this.authMode === 'login' ? 'Login nahi ho paya.' : 'Registration nahi ho payi.')
          );
        }
      });
  }

  enterDashboard(): void {
    if (!this.successUser) return;
    this.clearRedirectTimer();
    this.authService.completeLogin(this.successUser);
  }

  goBackToLogin(): void {
    this.clearRedirectTimer();
    this.showSuccess = false;
    this.authMode = 'login';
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
}
