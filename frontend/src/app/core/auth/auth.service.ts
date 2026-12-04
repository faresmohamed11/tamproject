import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, tap } from 'rxjs';

const TOKEN_KEY = 'tam_admin_token';

interface LoginResponse {
  ok: boolean;
  token: string;
  admin: { name: string; email: string };
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  readonly token = signal<string | null>(this.readToken());
  readonly isLoggedIn = computed(() => {
    const token = this.token();
    return !!token && !this.isExpired(token);
  });
  readonly email = computed(() => this.payload(this.token())?.email ?? '');

  login(email: string, password: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>('/api/auth/login', { email, password }).pipe(
      tap((res) => {
        this.token.set(res.token);
        try {
          localStorage.setItem(TOKEN_KEY, res.token);
        } catch {
          /* storage blocked: stay logged in for this tab only */
        }
      }),
    );
  }

  logout(): void {
    this.token.set(null);
    try {
      localStorage.removeItem(TOKEN_KEY);
    } catch {
      /* ignore */
    }
    this.router.navigateByUrl('/admin/login');
  }

  private readToken(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  }

  /** A JWT is "header.payload.signature"; the payload is base64 JSON we can read */
  private payload(token: string | null): { email: string; exp: number } | null {
    if (!token) return null;
    try {
      const base64 = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
      return JSON.parse(atob(base64));
    } catch {
      return null;
    }
  }

  private isExpired(token: string): boolean {
    const exp = this.payload(token)?.exp;
    return !exp || exp * 1000 < Date.now();
  }
}
