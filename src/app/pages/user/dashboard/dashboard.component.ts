import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  BankingDataService,
  DashboardCard,
  DashboardData,
  DashboardTransaction,
  LoanSummary,
  SpendCategory
} from '../../../services/banking-data.service';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  private readonly bankingDataService = inject(BankingDataService);
  private readonly authService = inject(AuthService);

  isLoading = false;
  errorMessage = '';
  greetingName = 'Demo User';
  roleLabel = 'User';
  memberLabel = 'Gold Member';

  submenu = [
    { label: 'Accounts', route: '../accounts' },
    { label: 'Transfers', route: '../transfers' },
    { label: 'Payments', route: '../payments' },
    { label: 'Loans & FD', route: '../loans-fd' },
    { label: 'Analytics', route: '../analytics' }
  ];

  cards: DashboardCard[] = [
    { label: 'Total Balance', value: 'Rs 8,24,350', change: '+2.3%', up: true, sub: 'vs last month' },
    { label: 'Monthly Income', value: 'Rs 1,25,000', change: '+4.8%', up: true, sub: 'salary credited' },
    { label: 'Monthly Expense', value: 'Rs 63,420', change: '-1.4%', up: false, sub: 'controlled spend' },
    { label: 'Investments', value: 'Rs 2,18,900', change: '+3.1%', up: true, sub: 'market linked' }
  ];

  quickActions = [
    { icon: '↑',  label: 'Send Money',     route: '../transfers' },
    { icon: '↓',  label: 'Receive',        route: '../accounts' },
    { icon: '📱', label: 'UPI Pay',        route: '../transfers' },
    { icon: '💡', label: 'Pay Bills',      route: '../payments' },
    { icon: '🔒', label: 'Fixed Deposit',  route: '../loans-fd' },
    { icon: '📊', label: 'Invest Now',     route: '../analytics' }
  ];

  transactions: DashboardTransaction[] = [
    {
      icon: 'UPI',
      iconBg: 'bg-blue',
      name: 'Grocery Store',
      date: 'Today, 10:15 AM',
      amount: '-Rs 1,280',
      amtClass: 'db',
      chip: 'Success',
      chipClass: 'green'
    },
    {
      icon: 'SAL',
      iconBg: 'bg-green',
      name: 'Salary Credit',
      date: '01 Mar 2026',
      amount: '+Rs 1,25,000',
      amtClass: 'cr',
      chip: 'Credited',
      chipClass: 'blue'
    }
  ];

  spendCategories: SpendCategory[] = [
    { label: 'Food', pct: 28, color: '#f4b400' },
    { label: 'Transport', pct: 17, color: '#1a73e8' },
    { label: 'Bills', pct: 31, color: '#0f9d58' },
    { label: 'Shopping', pct: 24, color: '#db4437' }
  ];
  loan: LoanSummary = {
    total: 'Rs 40,00,000',
    outstanding: 'Rs 31,85,000',
    progressPercent: 20,
    emiLabel: 'Rs 27,450/mo',
    nextDue: '05 Apr 2026'
  };

  ngOnInit(): void {
    const currentUser = this.authService.getCurrentUser();
    if (currentUser) {
      this.greetingName = currentUser.name;
      this.roleLabel = currentUser.role;
    }

    this.bankingDataService
      .getDashboard()
      .subscribe({
        next: (data) => this.applyDashboard(data),
        error: (error: Error) => {
          this.errorMessage = error.message;
        }
      });
  }

  private applyDashboard(data: DashboardData): void {
    this.greetingName = data.greetingName || this.greetingName;
    this.roleLabel = data.roleLabel || this.roleLabel;
    this.memberLabel = data.memberLabel || this.memberLabel;
    this.cards = data.cards;
    this.transactions = data.transactions;
    this.spendCategories = data.spendCategories;
    this.loan = data.loan;
  }
}
