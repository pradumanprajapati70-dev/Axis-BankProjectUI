import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, catchError, map, Observable, of, tap, throwError } from 'rxjs';
import { AppConfigService } from './app-config.service';
import { asRecord, getApiErrorMessage, readString } from './api.utils';

export interface User {
  id?: string;
  email: string;
  name: string;
  role: 'User' | 'Admin';
  initials: string;
  profileImage?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
  role: 'User' | 'Admin';
}

interface AuthSession {
  token: string;
  user: User;
  message?: string;
}

export interface RoleLoginRecord {
  id?: string;
  name: string;
  email: string;
  role: 'User' | 'Admin';
  loginAt: string;
}

export interface UserProfile {
  id?: string;
  name: string;
  email: string;
  role: 'User' | 'Admin';
  initials: string;
  status: string;
  portal: string;
  lastLogin: string;
  profileImageUrl?: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly sessionKey = 'nexbank_auth_session';
  private readonly loginHistoryKey = 'nexbank_role_logins';
  private userSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public user$: Observable<User | null> = this.userSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router,
    private appConfigService: AppConfigService
  ) {}

  private getUserFromStorage(): User | null {
    if (typeof sessionStorage === 'undefined') return null;

    try {
      const rawSession = sessionStorage.getItem(this.sessionKey);
      if (!rawSession) {
        return null;
      }

      const parsed = JSON.parse(rawSession) as { user?: User };
      return parsed.user ?? null;
    } catch {
      return null;
    }
  }

  login(credentials: LoginCredentials): Observable<User> {
    return this.executeAuthRequest('login', credentials);
  }

  register(credentials: LoginCredentials): Observable<User> {
    return this.executeAuthRequest('register', credentials);
  }

  getProfile(email: string): Observable<UserProfile> {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      return throwError(() => new Error('Profile ke liye valid email zaroori hai.'));
    }

    const profileEndpoint = `${this.appConfigService.getEndpointUrl('profile')}/${encodeURIComponent(normalizedEmail)}`;

    return this.http.get<unknown>(profileEndpoint).pipe(
      map((response) => this.mapProfileResponse(response)),
      catchError((error) =>
        throwError(() => new Error(getApiErrorMessage(error, 'Profile API se load nahi ho paya.')))
      )
    );
  }

  uploadProfileImage(email: string, file: File): Observable<string | undefined> {
    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail) {
      return throwError(() => new Error('Upload ke liye valid email zaroori hai.'));
    }

    const formData = new FormData();
    formData.append('email', normalizedEmail);
    formData.append('file', file);

    return this.http.patch<unknown>(this.appConfigService.getEndpointUrl('profileUpdateImage'), formData).pipe(
      catchError(() => this.http.post<unknown>(this.appConfigService.getEndpointUrl('profileUpload'), formData)),
      map((response) => this.readProfileImageUrl(response)),
      tap((profileImageUrl) => {
        if (profileImageUrl) {
          this.updateCurrentUserProfileImage(profileImageUrl);
        }
      }),
      catchError((error) =>
        throwError(() => new Error(getApiErrorMessage(error, 'Profile image upload nahi ho paya.')))
      )
    );
  }

  private executeAuthRequest(
    endpoint: 'login' | 'register',
    credentials: LoginCredentials
  ): Observable<User> {
    return this.http
      .post<unknown>(this.appConfigService.getEndpointUrl(endpoint), credentials)
      .pipe(
        map((response) => this.mapAuthResponse(response, credentials.role)),
        catchError((error) =>
          throwError(() =>
            new Error(
              getApiErrorMessage(
                error,
                endpoint === 'login'
                  ? 'Login request process nahi ho payi.'
                  : 'Register request process nahi ho payi.'
              )
            )
          )
        ),
        tap((session) => {
          sessionStorage.setItem(this.sessionKey, JSON.stringify(session));
          this.userSubject.next(session.user);
          this.storeRoleLogin(session.user);
        }),
        map((session) => session.user)
      );
  }

  completeLogin(user: User): void {
    this.userSubject.next(user);

    if (user.role === 'Admin') {
      void this.router.navigate(['/admin']);
      return;
    }

    void this.router.navigate(['/user/dashboard']);
  }

  logout(): void {
    sessionStorage.removeItem(this.sessionKey);
    this.userSubject.next(null);
    void this.router.navigate(['/']);
  }

  getCurrentUser(): User | null {
    return this.userSubject.value;
  }

  updateCurrentUserProfileImage(profileImage?: string): void {
    const currentUser = this.userSubject.value;
    if (!currentUser) {
      return;
    }

    const nextUser: User = {
      ...currentUser,
      profileImage: profileImage || undefined
    };

    this.userSubject.next(nextUser);

    if (typeof sessionStorage === 'undefined') {
      return;
    }

    try {
      const rawSession = sessionStorage.getItem(this.sessionKey);
      if (!rawSession) {
        return;
      }

      const parsed = JSON.parse(rawSession) as AuthSession;
      const updated: AuthSession = {
        ...parsed,
        user: {
          ...parsed.user,
          profileImage: profileImage || undefined
        }
      };

      sessionStorage.setItem(this.sessionKey, JSON.stringify(updated));
    } catch {
      // Ignore storage errors and keep in-memory update.
    }
  }

  isAuthenticated(): boolean {
    return this.userSubject.value !== null;
  }

  getUserRole(): 'User' | 'Admin' | null {
    return this.userSubject.value?.role || null;
  }

  getAccessToken(): string | null {
    if (typeof sessionStorage === 'undefined') return null;

    try {
      const rawSession = sessionStorage.getItem(this.sessionKey);
      if (!rawSession) {
        return null;
      }

      const parsed = JSON.parse(rawSession) as { token?: string };
      return parsed.token ?? null;
    } catch {
      return null;
    }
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

  private mapAuthResponse(response: unknown, fallbackRole: 'User' | 'Admin'): AuthSession {
    const root = asRecord(response);
    const nestedUser = asRecord(root?.['user']) ?? asRecord(asRecord(root?.['data'])?.['user']);
    const source = nestedUser ?? asRecord(root?.['data']) ?? root;
    const success = root?.['success'];
    const message =
      readString(root, ['message']) ?? readString(asRecord(root?.['data']), ['message']);

    if (success === false) {
      throw new Error(message ?? 'Authentication request reject ho gayi.');
    }

    const token =
      readString(root, ['token', 'accessToken', 'access_token', 'jwt']) ??
      readString(asRecord(root?.['data']), ['token', 'accessToken', 'access_token', 'jwt']);

    const email = readString(source, ['email', 'userEmail']);
    if (!token || !email) {
      throw new Error('Login response me token ya user email missing hai. API contract check karein.');
    }

    const name = readString(source, ['name', 'fullName', 'displayName']) ?? email;
    const roleValue = readString(source, ['role', 'userRole', 'roleName']) ?? fallbackRole;
    const role = roleValue.toLowerCase() === 'admin' ? 'Admin' : 'User';
    const initials =
      readString(source, ['initials']) ??
      name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('');

    return {
      token,
      message,
      user: {
        id: readString(source, ['id', 'userId']),
        email,
        name,
        role,
        initials: initials || email.slice(0, 2).toUpperCase(),
        profileImage: readString(source, ['profileImage', 'avatarUrl'])
      }
    };
  }

  private generateRecordId(): string {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
  }

  private mapProfileResponse(response: unknown): UserProfile {
    const payload = asRecord(response) ?? {};
    const roleValue = readString(payload, ['role', 'Role']) ?? 'User';
    const role = roleValue.toLowerCase() === 'admin' ? 'Admin' : 'User';

    const name = readString(payload, ['name', 'Name']) ?? 'User';
    const email = readString(payload, ['email', 'Email']) ?? 'user@nexbank.com';
    const derivedInitials =
      name
        .split(' ')
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part.charAt(0).toUpperCase())
        .join('') || 'NB';

    return {
      id: readString(payload, ['id', 'Id', 'userId', 'UserId']),
      name,
      email,
      role,
      initials: readString(payload, ['initials', 'Initials']) ?? derivedInitials,
      status: readString(payload, ['status', 'Status']) ?? 'Active',
      portal: readString(payload, ['portal', 'Portal']) ?? (role === 'Admin' ? 'Admin Dashboard' : 'User Dashboard'),
      lastLogin: readString(payload, ['lastLogin', 'LastLogin']) ?? 'Today · Just now',
      profileImageUrl: this.readProfileImageUrl(response)
    };
  }

  private readProfileImageUrl(response: unknown): string | undefined {
    const root = asRecord(response);
    const profile = asRecord(root?.['profile']) ?? asRecord(asRecord(root?.['data'])?.['profile']) ?? root;
    const value =
      readString(profile, ['profileImageUrl', 'ProfileImageUrl', 'avatarUrl', 'profileImage']) ??
      readString(root, ['profileImageUrl', 'ProfileImageUrl', 'avatarUrl', 'profileImage']);

    if (!value) {
      return undefined;
    }

    return this.normalizeImageUrl(value);
  }

  private normalizeImageUrl(value: string): string {
    if (/^https?:\/\//i.test(value) || value.startsWith('data:')) {
      return value;
    }

    if (value.startsWith('/')) {
      return value;
    }

    return `/${value}`;
  }
}
