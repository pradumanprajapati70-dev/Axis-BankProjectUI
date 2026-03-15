import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-loans-fd',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './loans-fd.component.html',
  styleUrl: './loans-fd.component.css'
})
export class LoansFdComponent {
  tab: 'loans' | 'fd' | 'apply' | 'emi' = 'loans';

  loans = [
    { icon: '🏠', type: 'Home Loan',  lender: 'SBI',       total: '₹45L',  outstanding: '₹32.8L', emi: '₹22,450', rate: '8.5%', next: 'Apr 10, 2026', progress: 27 },
    { icon: '🚗', type: 'Car Loan',   lender: 'HDFC Bank', total: '₹8L',   outstanding: '₹4.2L',  emi: '₹4,200',  rate: '9.1%', next: 'Apr 5, 2026',  progress: 47 }
  ];

  fdList = [
    { id: 'FD-2024-118', amount: '₹2,00,000', rate: '7.2%', started: 'Jan 2024', matures: 'Jan 2027', maturityAmt: '₹2,46,384', autoRenew: true }
  ];

  emi = { principal: 0, rate: 0, tenure: 0 };

  get emiResult(): number {
    const P = this.emi.principal;
    const r = this.emi.rate / 12 / 100;
    const n = this.emi.tenure;
    if (!P || !r || !n) return 0;
    return Math.round(P * r * Math.pow(1 + r, n) / (Math.pow(1 + r, n) - 1));
  }

  get totalPayable(): number {
    return this.emi.tenure ? this.emiResult * this.emi.tenure : 0;
  }

  get totalInterest(): number {
    return this.totalPayable ? this.totalPayable - this.emi.principal : 0;
  }
}
