import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface ServiceStatus {
  name: string; health: 'Online' | 'Degraded' | 'Offline'; latency: string; uptime: string;
}

@Component({
  selector: 'app-system',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './system.component.html',
  styleUrl: './system.component.css'
})
export class SystemComponent {
  tab: 'health' | 'settings' | 'security' | 'logs' = 'health';
  saved = false;

  services: ServiceStatus[] = [
    { name: 'Core Banking API',       health: 'Online',   latency: '42 ms',  uptime: '99.98%' },
    { name: 'Payment Gateway',        health: 'Online',   latency: '88 ms',  uptime: '99.95%' },
    { name: 'UPI Service',            health: 'Online',   latency: '31 ms',  uptime: '99.99%' },
    { name: 'KYC Verification API',   health: 'Degraded', latency: '340 ms', uptime: '98.20%' },
    { name: 'Fraud Detection Engine', health: 'Online',   latency: '120 ms', uptime: '99.90%' },
    { name: 'SMS / Email Gateway',    health: 'Online',   latency: '55 ms',  uptime: '99.85%' },
    { name: 'Database Cluster',       health: 'Online',   latency: '12 ms',  uptime: '99.99%' },
    { name: 'Cache (Redis)',          health: 'Online',   latency: '2 ms',   uptime: '100%'   }
  ];

  settings = { savingsRate: '3.5', fdRate: '7.2', impsLimit: '200000', neftLimit: '1000000', sessionTimeout: '30' };

  errorLogs = [
    { id: 'ERR-2201', message: 'KYC API timeout — retried 3x',          level: 'Warning',  time: 'Mar 15 · 11:42' },
    { id: 'ERR-2200', message: 'OTP service slow response (>3s)',         level: 'Warning',  time: 'Mar 15 · 09:15' },
    { id: 'ERR-2199', message: 'Failed login attempt (brute force IP)',   level: 'Critical', time: 'Mar 14 · 22:30' },
    { id: 'ERR-2198', message: 'Database connection pool exhausted',      level: 'Error',    time: 'Mar 14 · 18:00' },
    { id: 'ERR-2197', message: 'Payment callback timeout – RTGS',        level: 'Error',    time: 'Mar 14 · 14:22' }
  ];

  get onlineCount() { return this.services.filter(s => s.health === 'Online').length; }

  saveSettings() {
    this.saved = true;
    setTimeout(() => this.saved = false, 2500);
  }
}
