import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-transfers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transfers.component.html',
  styleUrl: './transfers.component.css'
})
export class TransfersComponent {
  tab: 'imps' | 'neft' | 'rtgs' | 'upi' = 'imps';
  success = false;

  form = { accNo: '', ifsc: '', name: '', amount: '', upiId: '', remark: '' };

  tabs = [
    { id: 'imps' as const, label: 'IMPS', desc: 'Instant · 24×7', limit: '₹2,00,000' },
    { id: 'neft' as const, label: 'NEFT', desc: 'Same day',        limit: '₹10,00,000' },
    { id: 'rtgs' as const, label: 'RTGS', desc: 'High value',      limit: '₹2L+ only' },
    { id: 'upi'  as const, label: 'UPI',  desc: 'Scan / ID',       limit: '₹1,00,000' }
  ];

  beneficiaries = [
    { initials: 'PS', name: 'Priya Sharma',  bank: 'ICICI •••• 3310', color: '#9B72CF' },
    { initials: 'AM', name: 'Amit Mehta',    bank: 'HDFC  •••• 8821', color: '#4A8EF5' },
    { initials: 'RV', name: 'Rahul Verma',   bank: 'SBI   •••• 5502', color: '#2ECC9E' }
  ];

  history = [
    { name: 'Priya Sharma',      date: 'Mar 14', amount: '₹15,000', type: 'IMPS', status: 'Success' },
    { name: 'Electricity Board', date: 'Mar 13', amount: '₹2,340',  type: 'NEFT', status: 'Success' },
    { name: 'Rahul Verma',       date: 'Mar 10', amount: '₹5,000',  type: 'UPI',  status: 'Success' }
  ];

  transfer() {
    const valid = this.tab === 'upi' ? !!this.form.upiId : (!!this.form.accNo && !!this.form.ifsc);
    if (valid && this.form.amount) {
      this.success = true;
      this.form = { accNo: '', ifsc: '', name: '', amount: '', upiId: '', remark: '' };
      setTimeout(() => this.success = false, 3000);
    }
  }

  setTab(t: typeof this.tab) { this.tab = t; this.success = false; }
}
