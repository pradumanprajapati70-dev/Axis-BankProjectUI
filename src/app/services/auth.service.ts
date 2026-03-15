import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';

export interface User {
  email: string;
  name: string;
  role: 'User' | 'Admin';
  initials: string;
  profileImage?: string;
}

export interface RoleLoginRecord {
  id?: string;
  name: string;
  email: string;
  role: 'User' | 'Admin';
  loginAt: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly loginHistoryKey = 'nexbank_role_logins';
  private userSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public user$: Observable<User | null> = this.userSubject.asObservable();

  constructor(private router: Router) {}

  private getUserFromStorage(): User | null {
    if (typeof sessionStorage === 'undefined') return null;
    const user = sessionStorage.getItem('nexbank_user');
    return user ? JSON.parse(user) : null;
  }

  login(user: User): void {
    sessionStorage.setItem('nexbank_user', JSON.stringify(user));
    this.userSubject.next(user);
    this.storeRoleLogin(user);

    // Navigate based on role
    if (user.role === 'Admin') {
      this.router.navigate(['/admin']);
    } else {
      this.router.navigate(['/user/dashboard']);
    }
  }

  logout(): void {
    sessionStorage.removeItem('nexbank_user');
    this.userSubject.next(null);
    this.router.navigate(['/']);
  }

  getCurrentUser(): User | null {
    return this.userSubject.value;
  }

  isAuthenticated(): boolean {
    return this.userSubject.value !== null;
  }

  getUserRole(): 'User' | 'Admin' | null {
    return this.userSubject.value?.role || null;
  }

  isAdmin(): boolean {
    return this.userSubject.value?.role === 'Admin';
  }

  isUser(): boolean {
    return this.userSubject.value?.role === 'User';
  }

  getRoleLoginHistory(): RoleLoginRecord[] {
    if (typeof localStorage === 'undefined') return [];
    const records = localStorage.getItem(this.loginHistoryKey);
    const parsed: RoleLoginRecord[] = records ? JSON.parse(records) : [];
    const cleaned = parsed.filter((record) => {
      const raw = `${record.name} ${record.email}`.toLowerCase();
      return !raw.includes('preview') && !raw.includes('development') && !raw.includes('develpment');
    });
    const normalized = cleaned.map((record) => ({
      ...record,
      id: record.id || this.generateRecordId()
    }));
    if (normalized.length !== parsed.length || normalized.some((x, i) => x.id !== cleaned[i]?.id)) {
      localStorage.setItem(this.loginHistoryKey, JSON.stringify(normalized));
    }
    return normalized;
  }

  clearRoleLoginHistory(): void {
    if (typeof localStorage === 'undefined') return;
    localStorage.removeItem(this.loginHistoryKey);
  }

  addRoleLoginRecord(record: Omit<RoleLoginRecord, 'id' | 'loginAt'> & { loginAt?: string }): void {
    const history = this.getRoleLoginHistory();
    const nextRecord: RoleLoginRecord = {
      id: this.generateRecordId(),
      name: record.name,
      email: record.email,
      role: record.role,
      loginAt: record.loginAt || new Date().toISOString()
    };
    localStorage.setItem(this.loginHistoryKey, JSON.stringify([nextRecord, ...history]));
  }

  updateRoleLoginRecord(updated: RoleLoginRecord): void {
    if (!updated.id) return;
    const history = this.getRoleLoginHistory().map((record) =>
      record.id === updated.id ? { ...record, ...updated } : record
    );
    localStorage.setItem(this.loginHistoryKey, JSON.stringify(history));
  }

  deleteRoleLoginRecord(recordId: string): void {
    const history = this.getRoleLoginHistory().filter((record) => record.id !== recordId);
    localStorage.setItem(this.loginHistoryKey, JSON.stringify(history));
  }

  private storeRoleLogin(user: User): void {
    this.addRoleLoginRecord({
      name: user.name,
      email: user.email,
      role: user.role
    });
  }

  private generateRecordId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }
}
