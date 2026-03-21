import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  AccountStatement,
  AccountSummary,
  AccountTransaction,
  AccountsData,
  BankingDataService
} from '../../../services/banking-data.service';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.css'
})
export class AccountsComponent implements OnInit {
  private readonly bankingDataService = inject(BankingDataService);

  selected = 0;
  isLoading = false;
  errorMessage = '';

  accounts: AccountSummary[] = [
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
  ];

  statements: AccountStatement[] = [
    { month: 'Mar 2026', txns: 42, debits: 'Rs 63,420', credits: 'Rs 1,25,000' },
    { month: 'Feb 2026', txns: 37, debits: 'Rs 58,130', credits: 'Rs 1,25,000' },
    { month: 'Jan 2026', txns: 40, debits: 'Rs 61,700', credits: 'Rs 1,10,000' }
  ];

  recentTxns: AccountTransaction[] = [
    { name: 'Electricity Bill', date: '18 Mar', amount: 'Rs 2,340', cr: false },
    { name: 'Refund - E-commerce', date: '16 Mar', amount: 'Rs 1,199', cr: true },
    { name: 'Fuel', date: '14 Mar', amount: 'Rs 3,000', cr: false }
  ];

  ngOnInit(): void {
    this.bankingDataService
      .getAccounts()
      .subscribe({
        next: (data: AccountsData) => {
          this.accounts = data.accounts;
          this.statements = data.statements;
          this.recentTxns = data.recentTransactions;
        },
        error: (error: Error) => {
          this.errorMessage = error.message;
        }
      });
  }
}
