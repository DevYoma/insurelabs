import { Component, inject, OnInit, signal } from '@angular/core';
import {
  LucideCar,
  LucideClipboardCheck,
  LucideFileText,
  LucideRefreshCw,
  LucideWallet,
} from '@lucide/angular';
import { HealthApiService, HealthData } from '../../../core/services/health-api.service';

@Component({
  selector: 'app-home',
  imports: [
    LucideCar,
    LucideClipboardCheck,
    LucideFileText,
    LucideWallet,
    LucideRefreshCw,
  ],
  templateUrl: './home.html',
})
export class HomePage implements OnInit {
  private readonly healthApi = inject(HealthApiService);

  protected readonly status = signal<'loading' | 'success' | 'error'>('loading');
  protected readonly health = signal<HealthData | null>(null);
  protected readonly errorMessage = signal<string | null>(null);

  protected readonly modules = [
    {
      title: 'Quotations & Pricing',
      description: 'Third-Party static rates and deterministic risk-based Comprehensive premiums.',
      icon: 'car',
    },
    {
      title: 'Underwriting Review',
      description: 'Manual risk assessment, information requests, and audited underwriting decisions.',
      icon: 'clipboard',
    },
    {
      title: 'Policies & Wallet',
      description: 'Paystack test-mode wallet top-ups, atomic policy issuance, and renewal tracking.',
      icon: 'wallet',
    },
    {
      title: 'Claims & Settlement',
      description: 'First Notice of Loss (FNOL), eligibility checks, and simulated wallet settlements.',
      icon: 'file',
    },
  ] as const;

  ngOnInit(): void {
    this.checkHealth();
  }

  protected checkHealth(): void {
    this.status.set('loading');
    this.errorMessage.set(null);

    this.healthApi.getHealth().subscribe({
      next: (res) => {
        this.health.set(res.data);
        this.status.set('success');
      },
      error: () => {
        this.errorMessage.set(
          'Unable to reach the InsureLab API. Ensure the ElysiaJS backend is running on port 3000.'
        );
        this.status.set('error');
      },
    });
  }
}
