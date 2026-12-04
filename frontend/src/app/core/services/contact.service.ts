import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

export type InquiryType = 'investment' | 'partnership' | 'companies' | 'careers' | 'media' | 'general';

export interface Inquiry {
  name: string;
  company: string;
  email: string;
  phone: string;
  type: InquiryType | '';
  message: string;
  website: string; // honeypot, must stay empty
}

export interface ApiResponse {
  ok: boolean;
  errors?: Record<string, string>;
  error?: string;
}

@Injectable({ providedIn: 'root' })
export class ContactService {
  private readonly http = inject(HttpClient);

  /** Sends the form to the Express API: POST /api/contact */
  send(inquiry: Inquiry): Observable<ApiResponse> {
    return this.http.post<ApiResponse>('/api/contact', inquiry);
  }
}
