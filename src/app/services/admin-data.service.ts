import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, throwError } from 'rxjs';
import { AppConfigService } from './app-config.service';
import { ApiEnvelope, getApiErrorMessage, unwrapApiData } from './api.utils';

export interface ManagedUser {
  id: string;
  initials: string;
  name: string;
  email: string;
  accNo: string;
  kyc: 'Verified' | 'Pending' | 'Rejected';
  status: 'Active' | 'Blocked' | 'Suspended';
  role: string;
  joined: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminDataService {
  constructor(
    private http: HttpClient,
    private appConfigService: AppConfigService
  ) {}

  getUsers(): Observable<ManagedUser[]> {
    return this.http
      .get<ApiEnvelope<ManagedUser[]>>(this.appConfigService.getEndpointUrl('adminUsers'))
      .pipe(
        map((response) => unwrapApiData(response)),
        catchError((error) =>
          throwError(() => new Error(getApiErrorMessage(error, 'Admin users load nahi ho paye.')))
        )
      );
  }

  updateUserStatus(userId: string, status: ManagedUser['status']): Observable<ManagedUser> {
    return this.http
      .patch<ApiEnvelope<ManagedUser>>(
        `${this.appConfigService.getEndpointUrl('adminUsers')}/${encodeURIComponent(userId)}/status`,
        { status }
      )
      .pipe(
        map((response) => unwrapApiData(response)),
        catchError((error) =>
          throwError(() => new Error(getApiErrorMessage(error, 'User status update nahi ho paya.')))
        )
      );
  }

  approveKyc(userId: string): Observable<ManagedUser> {
    return this.http
      .patch<ApiEnvelope<ManagedUser>>(
        `${this.appConfigService.getEndpointUrl('adminUsers')}/${encodeURIComponent(userId)}/kyc/approve`,
        {}
      )
      .pipe(
        map((response) => unwrapApiData(response)),
        catchError((error) =>
          throwError(() => new Error(getApiErrorMessage(error, 'KYC approve nahi ho paya.')))
        )
      );
  }
}