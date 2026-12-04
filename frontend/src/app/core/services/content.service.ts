import { HttpClient } from '@angular/common/http';
import { Injectable, inject, signal } from '@angular/core';
import { SiteContent } from '../models/content.models';

/**
 * Loads companies, leaders, partners and sectors from the API once,
 * and shares them with every component through a signal.
 */
@Injectable({ providedIn: 'root' })
export class ContentService {
  private readonly http = inject(HttpClient);

  readonly content = signal<SiteContent | null>(null);
  readonly error = signal(false);
  private requested = false;

  load(): void {
    if (this.requested) return; // only fetch once
    this.requested = true;

    this.http.get<SiteContent & { ok: boolean }>('/api/content').subscribe({
      next: (data) => this.content.set(data),
      error: () => this.error.set(true),
    });
  }
}
