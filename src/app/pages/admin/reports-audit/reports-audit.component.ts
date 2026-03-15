import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reports-audit',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports-audit.component.html',
  styleUrl: './reports-audit.component.css'
})
export class ReportsAuditComponent {
  tab: 'audit' | 'aml' | 'rbi' = 'audit';

  auditLogs = [
    { id: 'AUD-1001', action: 'User Login',            actor: 'admin@nexbank.com',  target: 'System',                       severity: 'Info',     time: 'Mar 15 · 11:45' },
    { id: 'AUD-1000', action: 'KYC Approved',          actor: 'staff@nexbank.com',  target: 'Sunita Joshi (SAV-48315)',      severity: 'Success',  time: 'Mar 15 · 11:30' },
    { id: 'AUD-0999', action: 'Transaction Flagged',   actor: 'System (Auto)',      target: 'TXN-8821 – Vikram Gupta',      severity: 'Warning',  time: 'Mar 15 · 09:50' },
    { id: 'AUD-0998', action: 'User Blocked',          actor: 'admin@nexbank.com',  target: 'Neha Kulkarni (SAV-48317)',     severity: 'Critical', time: 'Mar 14 · 16:00' },
    { id: 'AUD-0997', action: 'Loan Approved',         actor: 'staff@nexbank.com',  target: 'Sunita Joshi – Gold Loan',     severity: 'Success',  time: 'Mar 14 · 14:30' },
    { id: 'AUD-0996', action: 'System Config Changed', actor: 'admin@nexbank.com',  target: 'Interest Rate Settings',       severity: 'Warning',  time: 'Mar 13 · 10:00' }
  ];

  amlAlerts = [
    { id: 'AML-001', user: 'Vikram Gupta', reason: 'Unusual UPI pattern — 8 transactions in 10 min', risk: 'High',   amount: '₹8,400',   date: 'Mar 15' },
    { id: 'AML-002', user: 'Anon Source',  reason: 'Large cash deposit without ITR declaration',     risk: 'Medium', amount: '₹4,50,000', date: 'Mar 14' },
    { id: 'AML-003', user: 'Ravi Patel',   reason: 'Cross-border transfer above ₹1L threshold',     risk: 'Low',    amount: '₹2,00,000', date: 'Mar 12' }
  ];

  rbiReports = [
    { name: 'Monthly Credit Report',        period: 'February 2026',  status: 'Filed',   due: 'Mar 15', fileSize: '2.4 MB' },
    { name: 'Quarterly NPA Report',         period: 'Q4 FY25-26',     status: 'Due',     due: 'Mar 31', fileSize: '—'      },
    { name: 'Annual Financial Statements',  period: 'FY 2025-26',     status: 'Pending', due: 'Apr 30', fileSize: '—'      },
    { name: 'CRAR Adequacy Report',         period: 'March 2026',     status: 'Due',     due: 'Apr 15', fileSize: '—'      }
  ];
}
