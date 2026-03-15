import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Account {
  icon: string; type: string; bank: string;
  accNo: string; balance: string; primary: boolean; color: string;
}

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accounts.component.html',
  styleUrl: './accounts.component.css'
})
export class AccountsComponent {
  selected = 0;

  accounts: Account[] = [
    { icon: '🏦', type: 'Savings Account', bank: 'HDFC Bank', accNo: '•••• 4821', balance: '₹8,24,350', primary: true,  color: '#C9A84C' },
    { icon: '💳', type: 'Current Account', bank: 'SBI',       accNo: '•••• 2230', balance: '₹1,45,800', primary: false, color: '#4A8EF5' },
    { icon: '📊', type: 'Fixed Deposit',   bank: 'HDFC Bank', accNo: 'FD-2024-118',balance: '₹2,00,000', primary: false, color: '#9B72CF' }
  ];

  statements = [
    { month: 'March 2026',    txns: 48, debits: '₹38,240',  credits: '₹1,20,000' },
    { month: 'February 2026', txns: 61, debits: '₹39,520',  credits: '₹1,20,000' },
    { month: 'January 2026',  txns: 55, debits: '₹41,100',  credits: '₹1,20,000' }
  ];

  recentTxns = [
    { name: 'Salary Credit', date: 'Mar 15', amount: '+₹1,20,000', cr: true },
    { name: 'Amazon Purchase', date: 'Mar 14', amount: '−₹8,499', cr: false },
    { name: 'BESCOM Bill', date: 'Mar 13', amount: '−₹2,340', cr: false },
    { name: 'Home Loan EMI', date: 'Mar 10', amount: '−₹22,450', cr: false },
    { name: 'Dividend Credit', date: 'Mar 8', amount: '+₹3,200', cr: true }
  ];
}
