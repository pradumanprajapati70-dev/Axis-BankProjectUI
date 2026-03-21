import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable, catchError, of } from 'rxjs';
import { AppConfigService } from './app-config.service';
import { ApiEnvelope, unwrapApiData } from './api.utils';

export interface DashboardCard {
  label: string;
  value: string;
  change: string;
  up: boolean | null;
  sub: string;
}

export interface DashboardTransaction {
  icon: string;
  iconBg: string;
  name: string;
  date: string;
  amount: string;
  amtClass: string;
  chip: string;
  chipClass: string;
}

export interface SpendCategory {
  label: string;
  pct: number;
  color: string;
}

export interface LoanSummary {
  total: string;
  outstanding: string;
  progressPercent: number;
  emiLabel: string;
  nextDue: string;
}

export interface DashboardData {
  greetingName: string;
  roleLabel: string;
  memberLabel: string;
  cards: DashboardCard[];
  transactions: DashboardTransaction[];
  spendCategories: SpendCategory[];
  loan: LoanSummary;
}

export interface AccountSummary {
  id: string;
  icon: string;
  type: string;
  bank: string;
  accNo: string;
  balance: string;
  primary: boolean;
  color: string;
}

export interface AccountStatement {
  month: string;
  txns: number;
  debits: string;
  credits: string;
}

export interface AccountTransaction {
  name: string;
  date: string;
  amount: string;
  cr: boolean;
}

export interface AccountsData {
  accounts: AccountSummary[];
  statements: AccountStatement[];
  recentTransactions: AccountTransaction[];
}

@Injectable({
  providedIn: 'root'
})
export class BankingDataService {
  constructor(
    private http: HttpClient,
    private appConfigService: AppConfigService
  ) {}

  getDashboard(): Observable<DashboardData> {
    return this.http
      .get<ApiEnvelope<DashboardData>>(this.appConfigService.getEndpointUrl('dashboard'))
      .pipe(
        map((response) => unwrapApiData(response)),
        catchError(() => of(this.getMockDashboard()))
      );
  }

  getAccounts(): Observable<AccountsData> {
    return this.http
      .get<ApiEnvelope<AccountsData>>(this.appConfigService.getEndpointUrl('accounts'))
      .pipe(
        map((response) => unwrapApiData(response)),
        catchError(() => of(this.getMockAccounts()))
      );
  }

  private getMockDashboard(): DashboardData {
    return {
      greetingName: 'Demo User',
      roleLabel: 'User',
      memberLabel: 'Gold Member',
      cards: [
        { label: 'Total Balance', value: 'Rs 8,24,350', change: '+2.3%', up: true, sub: 'vs last month' },
        { label: 'Monthly Income', value: 'Rs 1,25,000', change: '+4.8%', up: true, sub: 'salary credited' },
        { label: 'Monthly Expense', value: 'Rs 63,420', change: '-1.4%', up: false, sub: 'controlled spend' },
        { label: 'Investments', value: 'Rs 2,18,900', change: '+3.1%', up: true, sub: 'market linked' }
      ],
      transactions: [
        {
          icon: 'UPI',
          iconBg: 'bg-blue',
          name: 'Grocery Store',
          date: 'Today, 10:15 AM',
          amount: '-Rs 1,280',
          amtClass: 'debit',
          chip: 'Success',
          chipClass: 'green'
        },
        {
          icon: 'SAL',
          iconBg: 'bg-green',
          name: 'Salary Credit',
          date: '01 Mar 2026',
          amount: '+Rs 1,25,000',
          amtClass: 'credit',
          chip: 'Credited',
          chipClass: 'blue'
        },
        {
          icon: 'EMI',
          iconBg: 'bg-orange',
          name: 'Home Loan EMI',
          date: '05 Mar 2026',
          amount: '-Rs 27,450',
          amtClass: 'debit',
          chip: 'Auto Debit',
          chipClass: 'orange'
        }
      ],
      spendCategories: [
        { label: 'Food', pct: 28, color: '#f4b400' },
        { label: 'Transport', pct: 17, color: '#1a73e8' },
        { label: 'Bills', pct: 31, color: '#0f9d58' },
        { label: 'Shopping', pct: 24, color: '#db4437' }
      ],
      loan: {
        total: 'Rs 40,00,000',
        outstanding: 'Rs 31,85,000',
        progressPercent: 20,
        emiLabel: 'Rs 27,450/mo',
        nextDue: '05 Apr 2026'
      }
    };
  }

  private getMockAccounts(): AccountsData {
    return {
      accounts: [
        {
          id: 'acc-001',
          icon: 'bank',
          type: 'Savings Account',
          bank: 'Axis Bank',
          accNo: 'XXXXXX4821',
          balance: 'Rs 6,78,210',
          primary: true,
          color: '#1a73e8'
        },
        {
          id: 'acc-002',
          icon: 'wallet',
          type: 'Current Account',
          bank: 'Axis Bank',
          accNo: 'XXXXXX9180',
          balance: 'Rs 1,46,140',
          primary: false,
          color: '#0f9d58'
        }
      ],
      statements: [
        { month: 'Mar 2026', txns: 42, debits: 'Rs 63,420', credits: 'Rs 1,25,000' },
        { month: 'Feb 2026', txns: 37, debits: 'Rs 58,130', credits: 'Rs 1,25,000' },
        { month: 'Jan 2026', txns: 40, debits: 'Rs 61,700', credits: 'Rs 1,10,000' }
      ],
      recentTransactions: [
        { name: 'Electricity Bill', date: '18 Mar', amount: 'Rs 2,340', cr: false },
        { name: 'Refund - E-commerce', date: '16 Mar', amount: 'Rs 1,199', cr: true },
        { name: 'Fuel', date: '14 Mar', amount: 'Rs 3,000', cr: false }
      ]
    };
  }
}