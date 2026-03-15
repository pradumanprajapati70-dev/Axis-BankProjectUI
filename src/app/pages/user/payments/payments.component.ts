import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Bill {
  icon: string; name: string; provider: string;
  amount: string; due: string; urgent: boolean; paid: boolean;
}

@Component({
  selector: 'app-payments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './payments.component.html',
  styleUrl: './payments.component.css'
})
export class PaymentsComponent {
  bills: Bill[] = [
    { icon: '💡', name: 'Electricity', provider: 'BESCOM',      amount: '₹2,340', due: 'Due Mar 20', urgent: true,  paid: false },
    { icon: '📶', name: 'Mobile/DTH',  provider: 'Jio Postpaid',amount: '₹799',   due: 'Due Mar 25', urgent: false, paid: false },
    { icon: '🚰', name: 'Water / Gas', provider: 'BWSSB',        amount: '₹480',   due: 'Due Apr 1',  urgent: false, paid: false },
    { icon: '🏥', name: 'Insurance',   provider: 'LIC Premium',  amount: '₹4,250', due: 'Due Mar 22', urgent: true,  paid: false }
  ];

  autopays = [
    { name: 'Netflix', amount: '₹649/mo', next: 'Apr 1' },
    { name: 'SIP',     amount: '₹5,000/mo', next: 'Apr 5' }
  ];

  payBill(bill: Bill) { bill.paid = true; }
}
