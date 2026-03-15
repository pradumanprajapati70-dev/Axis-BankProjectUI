import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface Txn {
  icon: string; iconBg: string;
  name: string; date: string;
  amount: string; amtClass: string;
  chip: string; chipClass: string;
}

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  submenu = [
    { label: 'Accounts', route: '../accounts' },
    { label: 'Transfers', route: '../transfers' },
    { label: 'Payments', route: '../payments' },
    { label: 'Loans & FD', route: '../loans-fd' },
    { label: 'Analytics', route: '../analytics' }
  ];

  cards = [
    { label: 'Total Balance',  value: '₹12,84,350', change: '▲ 8.4% this month', up: true,  sub: 'HDFC •••• 4821' },
    { label: 'Monthly Spend',  value: '₹38,240',    change: '▼ 3.2% vs last',    up: false, sub: 'Budget: ₹50,000' },
    { label: 'Investments',    value: '₹5,42,800',  change: '▲ 14.7% returns',   up: true,  sub: 'MF + FD portfolio' },
    { label: 'EMI This Month', value: '₹26,650',    change: 'Home + Car loan',    up: null,  sub: 'Next: Apr 10' }
  ];

  quickActions = [
    { icon: '↑',  label: 'Send Money',     route: '../transfers' },
    { icon: '↓',  label: 'Receive',        route: '../accounts' },
    { icon: '📱', label: 'UPI Pay',        route: '../transfers' },
    { icon: '💡', label: 'Pay Bills',      route: '../payments' },
    { icon: '🔒', label: 'Fixed Deposit',  route: '../loans-fd' },
    { icon: '📊', label: 'Invest Now',     route: '../analytics' }
  ];

  transactions: Txn[] = [
    { icon: '💼', iconBg: 'rgba(46,204,158,.12)',  name: 'Salary Credit — Tata Consultancy', date: 'Mar 15 · 10:32 AM', amount: '+₹1,20,000', amtClass: 'cr', chip: 'Completed', chipClass: 'green' },
    { icon: '🛒', iconBg: 'rgba(74,142,245,.12)',  name: 'Amazon — Electronics',             date: 'Mar 14 · 3:15 PM',  amount: '−₹8,499',    amtClass: 'db', chip: 'Shopping',  chipClass: 'blue' },
    { icon: '⚡', iconBg: 'rgba(201,168,76,.12)',  name: 'Electricity Bill — BESCOM',        date: 'Mar 13 · 11:00 AM', amount: '−₹2,340',    amtClass: 'db', chip: 'Utilities', chipClass: 'gold' },
    { icon: '🏠', iconBg: 'rgba(155,114,207,.12)', name: 'Home Loan EMI — SBI',              date: 'Mar 10 · 9:00 AM',  amount: '−₹22,450',   amtClass: 'db', chip: 'EMI',      chipClass: 'purple' }
  ];

  spendCategories = [
    { label: 'Shopping',   pct: 28, color: '#4A8EF5' },
    { label: 'Utilities',  pct: 18, color: '#C9A84C' },
    { label: 'EMI/Loans',  pct: 35, color: '#9B72CF' },
    { label: 'Food',       pct: 12, color: '#E05555' }
  ];
}
