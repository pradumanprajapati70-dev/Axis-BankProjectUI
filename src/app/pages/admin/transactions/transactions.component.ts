import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Txn {
  id: string; user: string; type: string;
  amount: string; date: string;
  status: 'Success' | 'Pending' | 'Flagged' | 'Rejected';
  channel: string;
}

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './transactions.component.html',
  styleUrl: './transactions.component.css'
})
export class TransactionsComponent {
  tab: 'all' | 'pending' | 'flagged' | 'refunds' = 'all';
  search = '';

  txns: Txn[] = [
    { id: 'TXN-8823', user: 'Priya Kapoor',  type: 'IMPS', amount: '₹25,000',    date: 'Mar 15 · 11:32', status: 'Success', channel: 'Net Banking' },
    { id: 'TXN-8822', user: 'Amit Mehta',    type: 'NEFT', amount: '₹1,50,000',  date: 'Mar 15 · 10:15', status: 'Pending', channel: 'Mobile App'  },
    { id: 'TXN-8821', user: 'Vikram Gupta',  type: 'UPI',  amount: '₹8,400',     date: 'Mar 15 · 09:50', status: 'Flagged', channel: 'UPI App'     },
    { id: 'TXN-8820', user: 'Raj Singh',     type: 'RTGS', amount: '₹5,00,000',  date: 'Mar 14 · 14:20', status: 'Success', channel: 'Branch'      },
    { id: 'TXN-8819', user: 'Neha Kulkarni', type: 'IMPS', amount: '₹12,000',    date: 'Mar 14 · 12:00', status: 'Rejected', channel: 'Mobile App' },
    { id: 'TXN-8818', user: 'Meena Pillai',  type: 'NEFT', amount: '₹45,000',    date: 'Mar 13 · 10:30', status: 'Success', channel: 'Net Banking' },
    { id: 'TXN-8817', user: 'Ravi Patel',    type: 'IMPS', amount: '₹3,200',     date: 'Mar 13 · 09:00', status: 'Pending', channel: 'Mobile App'  }
  ];

  get filtered(): Txn[] {
    let list = this.txns;
    if (this.tab === 'pending') list = list.filter(t => t.status === 'Pending');
    if (this.tab === 'flagged') list = list.filter(t => t.status === 'Flagged');
    if (this.tab === 'refunds') list = list.filter(t => t.status === 'Rejected');
    if (this.search) {
      const q = this.search.toLowerCase();
      list = list.filter(t => t.user.toLowerCase().includes(q) || t.id.toLowerCase().includes(q));
    }
    return list;
  }

  approve(t: Txn) { t.status = 'Success'; }
  reject(t: Txn)  { t.status = 'Rejected'; }

  get stats() {
    const all = this.txns;
    return {
      total:   all.length,
      success: all.filter(t => t.status === 'Success').length,
      pending: all.filter(t => t.status === 'Pending').length,
      flagged: all.filter(t => t.status === 'Flagged').length
    };
  }
}
