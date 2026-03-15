import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './analytics.component.html',
  styleUrl: './analytics.component.css'
})
export class AnalyticsComponent {
  range: '3M' | '6M' | '1Y' = '6M';

  categories = [
    { label: 'EMI / Loans',     amount: '₹16,000', pct: 35, color: '#9B72CF' },
    { label: 'Shopping',        amount: '₹12,840', pct: 28, color: '#4A8EF5' },
    { label: 'Utilities',       amount: '₹8,200',  pct: 18, color: '#C9A84C' },
    { label: 'Food & Dining',   amount: '₹5,480',  pct: 12, color: '#E05555' },
    { label: 'Travel',          amount: '₹3,200',  pct:  7, color: '#2ECC9E' }
  ];

  monthly = [
    { m: 'Oct', inc: 1.2, exp: 0.38 },
    { m: 'Nov', inc: 1.2, exp: 0.45 },
    { m: 'Dec', inc: 1.5, exp: 0.62 },
    { m: 'Jan', inc: 1.2, exp: 0.41 },
    { m: 'Feb', inc: 1.2, exp: 0.35 },
    { m: 'Mar', inc: 1.2, exp: 0.38 }
  ];

  budgets = [
    { label: 'Shopping',      limit: 15000, spent: 12840, color: '#4A8EF5' },
    { label: 'Food',          limit: 8000,  spent: 5480,  color: '#E05555' },
    { label: 'Travel',        limit: 5000,  spent: 3200,  color: '#2ECC9E' },
    { label: 'Entertainment', limit: 3000,  spent: 1200,  color: '#9B72CF' }
  ];

  pct(spent: number, limit: number) { return Math.min(100, Math.round(spent / limit * 100)); }
  fmt(n: number) { return '₹' + n.toLocaleString('en-IN'); }
}
