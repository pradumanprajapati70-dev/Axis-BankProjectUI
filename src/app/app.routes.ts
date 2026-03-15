import { Routes } from '@angular/router';
import { adminGuard, userGuard, loginRedirectGuard } from './services/auth.guard';

export const routes: Routes = [
  {
    path: '',
    canActivate: [loginRedirectGuard],
    loadComponent: () => import('./pages/auth/role-login/role-login.component').then(m => m.RoleLoginComponent)
  },
  {
    path: 'user',
    canActivate: [userGuard],
    loadComponent: () => import('./pages/user/user-layout/user-layout.component').then(m => m.UserLayoutComponent),
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', loadComponent: () => import('./pages/user/dashboard/dashboard.component').then(m => m.DashboardComponent) },
      { path: 'accounts',  loadComponent: () => import('./pages/user/accounts/accounts.component').then(m => m.AccountsComponent) },
      { path: 'transfers', loadComponent: () => import('./pages/user/transfers/transfers.component').then(m => m.TransfersComponent) },
      { path: 'payments',  loadComponent: () => import('./pages/user/payments/payments.component').then(m => m.PaymentsComponent) },
      { path: 'loans-fd',  loadComponent: () => import('./pages/user/loans-fd/loans-fd.component').then(m => m.LoansFdComponent) },
      { path: 'analytics', loadComponent: () => import('./pages/user/analytics/analytics.component').then(m => m.AnalyticsComponent) }
    ]
  },
  {
    path: 'admin',
    canActivate: [adminGuard],
    loadComponent: () => import('./pages/admin/admin-layout/admin-layout.component').then(m => m.AdminLayoutComponent),
    children: [
      { path: '', redirectTo: 'user-management', pathMatch: 'full' },
      { path: 'user-management', loadComponent: () => import('./pages/admin/user-management/user-management.component').then(m => m.UserManagementComponent) },
      { path: 'user-role',       loadComponent: () => import('./pages/admin/user-role/user-role.component').then(m => m.UserRoleComponent) },
      { path: 'transactions',    loadComponent: () => import('./pages/admin/transactions/transactions.component').then(m => m.TransactionsComponent) },
      { path: 'loans-kyc',       loadComponent: () => import('./pages/admin/loans-kyc/loans-kyc.component').then(m => m.LoansKycComponent) },
      { path: 'reports-audit',   loadComponent: () => import('./pages/admin/reports-audit/reports-audit.component').then(m => m.ReportsAuditComponent) },
      { path: 'system',          loadComponent: () => import('./pages/admin/system/system.component').then(m => m.SystemComponent) }
    ]
  },
  { path: '**', redirectTo: '' }
];

