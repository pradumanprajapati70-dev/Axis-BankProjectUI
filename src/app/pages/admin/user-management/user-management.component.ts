import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface User {
  initials: string; name: string; email: string;
  accNo: string; kyc: 'Verified' | 'Pending' | 'Rejected';
  status: 'Active' | 'Blocked' | 'Suspended'; role: string; joined: string;
}

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './user-management.component.html',
  styleUrl: './user-management.component.css'
})
export class UserManagementComponent {
  tab: 'all' | 'new' | 'blocked' | 'premium' | 'kyc' | 'roles' = 'all';
  search = '';

  users: User[] = [
    { initials: 'PK', name: 'Priya Kapoor',   email: 'priya.k@email.com',  accNo: 'SAV-48320', kyc: 'Verified', status: 'Active',    role: 'User',    joined: 'Mar 15' },
    { initials: 'AM', name: 'Amit Mehta',     email: 'amit.m@email.com',   accNo: 'SAV-48319', kyc: 'Pending',  status: 'Active',    role: 'User',    joined: 'Mar 15' },
    { initials: 'RS', name: 'Raj Singh',      email: 'raj.s@email.com',    accNo: 'SAV-48318', kyc: 'Verified', status: 'Active',    role: 'Premium', joined: 'Mar 14' },
    { initials: 'NK', name: 'Neha Kulkarni',  email: 'neha.k@email.com',   accNo: 'SAV-48317', kyc: 'Rejected', status: 'Blocked',   role: 'User',    joined: 'Mar 14' },
    { initials: 'VG', name: 'Vikram Gupta',   email: 'vikram.g@email.com', accNo: 'SAV-48316', kyc: 'Pending',  status: 'Active',    role: 'User',    joined: 'Mar 13' },
    { initials: 'SJ', name: 'Sunita Joshi',   email: 'sunita.j@email.com', accNo: 'SAV-48315', kyc: 'Verified', status: 'Active',    role: 'Premium', joined: 'Mar 12' },
    { initials: 'RP', name: 'Ravi Patel',     email: 'ravi.p@email.com',   accNo: 'SAV-48314', kyc: 'Pending',  status: 'Suspended', role: 'User',    joined: 'Mar 11' },
    { initials: 'MP', name: 'Meena Pillai',   email: 'meena.p@email.com',  accNo: 'SAV-48313', kyc: 'Verified', status: 'Active',    role: 'User',    joined: 'Mar 10' }
  ];

  get filtered(): User[] {
    let list = this.users;
    if (this.tab === 'new')     list = list.filter(u => u.kyc === 'Pending');
    if (this.tab === 'blocked') list = list.filter(u => u.status !== 'Active');
    if (this.tab === 'premium') list = list.filter(u => u.role === 'Premium');
    if (this.tab === 'kyc')     list = list.filter(u => u.kyc === 'Pending');
    if (this.search) {
      const q = this.search.toLowerCase();
      list = list.filter(u => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q) || u.accNo.toLowerCase().includes(q));
    }
    return list;
  }

  toggleBlock(u: User)  { u.status = u.status === 'Active' ? 'Blocked' : 'Active'; }
  approveKyc(u: User)   { u.kyc = 'Verified'; }
}
