import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface LoanApp {
  applicant: string; initials: string; type: string;
  amount: string; rate: string; tenure: string;
  status: 'Pending' | 'Active' | 'Overdue'; date: string;
}

interface KycDoc {
  user: string; initials: string; doc: string;
  submittedOn: string; status: 'Pending' | 'Verified' | 'Rejected';
}

@Component({
  selector: 'app-loans-kyc',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './loans-kyc.component.html',
  styleUrl: './loans-kyc.component.css'
})
export class LoansKycComponent {
  tab: 'applications' | 'active' | 'overdue' | 'kyc' | 'verified' = 'applications';

  loans: LoanApp[] = [
    { applicant: 'Amit Mehta',   initials: 'AM', type: 'Home Loan',     amount: '₹35L', rate: '8.5%', tenure: '20Y', status: 'Pending', date: 'Mar 15' },
    { applicant: 'Ravi Patel',   initials: 'RP', type: 'Personal Loan', amount: '₹5L',  rate: '12%',  tenure: '3Y',  status: 'Pending', date: 'Mar 14' },
    { applicant: 'Vikram Gupta', initials: 'VG', type: 'Car Loan',      amount: '₹8L',  rate: '9.1%', tenure: '5Y',  status: 'Pending', date: 'Mar 13' },
    { applicant: 'Sunita Joshi', initials: 'SJ', type: 'Gold Loan',     amount: '₹2L',  rate: '7.5%', tenure: '1Y',  status: 'Active',  date: 'Feb 20' },
    { applicant: 'Priya Kapoor', initials: 'PK', type: 'Home Loan',     amount: '₹45L', rate: '8.5%', tenure: '25Y', status: 'Active',  date: 'Jan 10' },
    { applicant: 'Meena Pillai', initials: 'MP', type: 'Car Loan',      amount: '₹6L',  rate: '9.5%', tenure: '4Y',  status: 'Overdue', date: 'Oct 2024' }
  ];

  kycDocs: KycDoc[] = [
    { user: 'Amit Mehta',   initials: 'AM', doc: 'Aadhaar + PAN',         submittedOn: 'Mar 15', status: 'Pending'  },
    { user: 'Ravi Patel',   initials: 'RP', doc: 'Aadhaar + PAN + Proof', submittedOn: 'Mar 14', status: 'Pending'  },
    { user: 'Vikram Gupta', initials: 'VG', doc: 'Aadhaar only',           submittedOn: 'Mar 13', status: 'Pending'  },
    { user: 'Sunita Joshi', initials: 'SJ', doc: 'Passport + PAN',         submittedOn: 'Mar 10', status: 'Verified' },
    { user: 'Neha Kulkarni',initials: 'NK', doc: 'Aadhaar',                submittedOn: 'Mar 8',  status: 'Rejected' },
    { user: 'Meena Pillai', initials: 'MP', doc: 'PAN + Address proof',    submittedOn: 'Mar 7',  status: 'Verified' }
  ];

  get visibleLoans() {
    if (this.tab === 'applications') return this.loans.filter(l => l.status === 'Pending');
    if (this.tab === 'active')       return this.loans.filter(l => l.status === 'Active');
    if (this.tab === 'overdue')      return this.loans.filter(l => l.status === 'Overdue');
    return this.loans;
  }

  get visibleKyc() {
    if (this.tab === 'verified') return this.kycDocs.filter(k => k.status === 'Verified');
    return this.kycDocs.filter(k => k.status === 'Pending');
  }

  approveLoan(l: LoanApp) { l.status = 'Active'; }
  approveKyc(d: KycDoc)   { d.status = 'Verified'; }
  rejectKyc(d: KycDoc)    { d.status = 'Rejected'; }
}
