import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { LanguageService } from '../../../core/i18n/language.service';
import { TranslationKey } from '../../../core/i18n/translations';
import {
  AdminService,
  InquiryRecord,
  InquiryStats,
  InquiryStatus,
} from '../../../core/services/admin.service';
import { InquiryType } from '../../../core/services/contact.service';

@Component({
  selector: 'app-dashboard-page',
  imports: [RouterLink],
  templateUrl: './dashboard.page.html',
  styleUrl: './dashboard.page.css',
})
export class DashboardPage implements OnInit {
  readonly i18n = inject(LanguageService);
  readonly auth = inject(AuthService);
  private readonly api = inject(AdminService);

  readonly statuses: InquiryStatus[] = ['new', 'read', 'replied'];
  readonly types: InquiryType[] = ['investment', 'partnership', 'companies', 'careers', 'media', 'general'];

  // ---- filters ----
  readonly status = signal<InquiryStatus | ''>('');
  readonly type = signal<InquiryType | ''>('');
  readonly q = signal('');
  readonly page = signal(1);

  // ---- data ----
  readonly items = signal<InquiryRecord[]>([]);
  readonly total = signal(0);
  readonly pages = signal(1);
  readonly stats = signal<InquiryStats | null>(null);
  readonly loading = signal(true);
  readonly selectedId = signal<string | null>(null);
  readonly selected = computed(() => this.items().find((i) => i._id === this.selectedId()) ?? null);

  private searchTimer?: ReturnType<typeof setTimeout>;

  ngOnInit(): void {
    this.load();
    this.loadStats();
  }

  load(): void {
    this.loading.set(true);
    this.api
      .list({ status: this.status(), type: this.type(), q: this.q(), page: this.page() })
      .subscribe({
        next: (res) => {
          this.items.set(res.items);
          this.total.set(res.total);
          this.pages.set(res.pages);
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  loadStats(): void {
    this.api.stats().subscribe((s) => this.stats.set(s));
  }

  // ---- filter actions ----
  filterStatus(status: InquiryStatus | ''): void {
    this.status.set(status);
    this.page.set(1);
    this.load();
  }

  filterType(type: string): void {
    this.type.set(type as InquiryType | '');
    this.page.set(1);
    this.load();
  }

  /** Wait until the admin stops typing for 300ms, then search */
  search(text: string): void {
    this.q.set(text);
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => {
      this.page.set(1);
      this.load();
    }, 300);
  }

  goTo(page: number): void {
    if (page < 1 || page > this.pages()) return;
    this.page.set(page);
    this.load();
  }

  // ---- inquiry actions ----
  select(item: InquiryRecord): void {
    this.selectedId.set(item._id);
    if (item.status === 'new') this.setStatus(item, 'read'); // opening it = read
  }

  setStatus(item: InquiryRecord, status: InquiryStatus): void {
    this.api.setStatus(item._id, status).subscribe((res) => {
      this.items.update((list) => list.map((i) => (i._id === item._id ? res.item : i)));
      this.loadStats();
    });
  }

  remove(item: InquiryRecord): void {
    if (!confirm(this.i18n.t('admin.confirmDelete'))) return;
    this.api.remove(item._id).subscribe(() => {
      this.selectedId.set(null);
      this.load();
      this.loadStats();
    });
  }

  // ---- display helpers ----
  statusLabel(status: InquiryStatus): TranslationKey {
    return `admin.status.${status}`;
  }

  typeLabel(type: InquiryType): TranslationKey {
    return `f.${type}`;
  }

  date(iso: string, withTime = false): string {
    // "-u-nu-latn" = Arabic month names but normal 0-9 digits
    return new Intl.DateTimeFormat(this.i18n.lang() === 'ar' ? 'ar-QA-u-nu-latn' : 'en-GB', {
      dateStyle: 'medium',
      ...(withTime ? { timeStyle: 'short' } : {}),
    }).format(new Date(iso));
  }

  mailto(item: InquiryRecord): string {
    const subject = encodeURIComponent(`Re: ${this.i18n.t(this.typeLabel(item.type))} — TAM Holding Group`);
    return `mailto:${item.email}?subject=${subject}`;
  }

  whatsapp(item: InquiryRecord): string {
    return `https://wa.me/${item.phone.replace(/[^\d]/g, '')}`;
  }

  initials(name: string): string {
    return name
      .split(/\s+/)
      .slice(0, 2)
      .map((w) => w[0] ?? '')
      .join('')
      .toUpperCase();
  }
}
