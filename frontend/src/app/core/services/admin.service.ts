import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { InquiryType } from './contact.service';

export type InquiryStatus = 'new' | 'read' | 'replied';

export interface InquiryRecord {
  _id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  type: InquiryType;
  message: string;
  status: InquiryStatus;
  createdAt: string;
}

export interface InquiryPage {
  items: InquiryRecord[];
  total: number;
  page: number;
  pages: number;
}

export interface InquiryStats {
  total: number;
  byStatus: Partial<Record<InquiryStatus, number>>;
  byType: Partial<Record<InquiryType, number>>;
}

export interface InquiryFilter {
  status?: InquiryStatus | '';
  type?: InquiryType | '';
  q?: string;
  page?: number;
}

/** Talks to the protected /api/admin endpoints (the interceptor adds the token) */
@Injectable({ providedIn: 'root' })
export class AdminService {
  private readonly http = inject(HttpClient);

  list(filter: InquiryFilter): Observable<InquiryPage> {
    let params = new HttpParams();
    for (const [key, value] of Object.entries(filter)) {
      if (value !== '' && value !== undefined && value !== null) params = params.set(key, String(value));
    }
    return this.http.get<InquiryPage>('/api/admin/inquiries', { params });
  }

  stats(): Observable<InquiryStats> {
    return this.http.get<InquiryStats>('/api/admin/stats');
  }

  setStatus(id: string, status: InquiryStatus): Observable<{ item: InquiryRecord }> {
    return this.http.patch<{ item: InquiryRecord }>(`/api/admin/inquiries/${id}`, { status });
  }

  remove(id: string): Observable<unknown> {
    return this.http.delete(`/api/admin/inquiries/${id}`);
  }
}
