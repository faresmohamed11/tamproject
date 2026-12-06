import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';
import { LanguageService } from '../../../core/i18n/language.service';
import { TranslationKey } from '../../../core/i18n/translations';

@Component({
  selector: 'app-login-page',
  imports: [ReactiveFormsModule, RouterLink],
  template: `
    <main class="page">
      <div class="bg" aria-hidden="true"><span></span><span></span></div>

      <form class="card" [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <div class="top">
          <img src="images/site/tam-logo.webp" alt="TAM Holding Group" />
          <button type="button" class="lang" (click)="i18n.toggle()">{{ i18n.t('lang.toggle') }}</button>
        </div>

        <h1>{{ i18n.t('admin.login') }}</h1>
        <p class="muted">{{ i18n.t('admin.loginText') }}</p>

        <label class="field">
          <span>{{ i18n.t('admin.email') }}</span>
          <input formControlName="email" type="email" autocomplete="username" dir="ltr" />
        </label>
        <label class="field">
          <span>{{ i18n.t('admin.password') }}</span>
          <input formControlName="password" type="password" autocomplete="current-password" dir="ltr" />
        </label>

        @if (error()) {
          <p class="error" role="alert">{{ i18n.t(error()!) }}</p>
        }

        <button class="btn btn--full" type="submit" [disabled]="loading()">
          {{ i18n.t('admin.signIn') }}
          @if (loading()) { <span class="spinner" aria-hidden="true"></span> }
        </button>

        <a routerLink="/" class="back">{{ i18n.t('admin.backToSite') }}</a>
      </form>
    </main>
  `,
  styles: `
    .page {
      position: relative;
      min-height: 100svh;
      display: grid;
      place-items: center;
      padding: 24px 16px;
      overflow: hidden;
      isolation: isolate;
    }
    .bg span {
      position: absolute;
      z-index: -1;
      border-radius: 50%;
      filter: blur(100px);
      opacity: 0.5;
    }
    .bg span:first-child { width: 480px; height: 480px; background: var(--accent-deep); top: -120px; inset-inline-end: -100px; }
    .bg span:last-child { width: 400px; height: 400px; background: var(--cyan); bottom: -140px; inset-inline-start: -100px; }

    .card {
      width: min(420px, 100%);
      display: grid;
      gap: 18px;
      padding: 36px;
      border-radius: 28px;
      background: rgba(10, 14, 26, 0.8);
      border: 1px solid var(--line);
      backdrop-filter: blur(20px);
      animation: rise 0.8s var(--ease);
    }
    @keyframes rise { from { opacity: 0; transform: translateY(24px); } }
    .top { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
    .top img { height: 56px; width: auto; }
    .lang {
      padding: 8px 14px; border-radius: 999px; border: 1px solid var(--line);
      background: transparent; color: var(--text); font: 600 13px var(--font); cursor: pointer;
    }
    h1 { font-size: 28px; }
    .muted { font-size: 15px; margin-top: -8px; }
    .field { display: grid; gap: 8px; font-size: 14px; font-weight: 600; color: var(--muted); }
    .field input {
      padding: 14px 16px; border-radius: 14px; border: 1px solid var(--line);
      background: rgba(0, 0, 0, 0.25); color: var(--text); font: 500 16px var(--font);
    }
    .field input:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 4px rgba(59, 108, 255, 0.15); }
    .error { color: var(--danger); font-size: 14px; animation: shake 0.4s var(--ease); }
    @keyframes shake { 25% { translate: -4px 0; } 75% { translate: 4px 0; } }
    .spinner {
      width: 18px; height: 18px; border-radius: 50%;
      border: 2px solid rgba(0, 0, 0, 0.25); border-top-color: #ffffff;
      animation: spin 0.7s linear infinite;
    }
    .back { justify-self: center; font-size: 14px; color: var(--muted); }
    .back:hover { color: var(--accent-2); }
  `,
})
export class LoginPage {
  readonly i18n = inject(LanguageService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly form = inject(FormBuilder).nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
  });

  readonly loading = signal(false);
  readonly error = signal<TranslationKey | null>(null);

  submit(): void {
    if (this.form.invalid) {
      this.error.set('admin.badLogin');
      return;
    }
    this.loading.set(true);
    this.error.set(null);

    const { email, password } = this.form.getRawValue();
    this.auth.login(email, password).subscribe({
      next: () => this.router.navigateByUrl('/admin'),
      error: (err: HttpErrorResponse) => {
        this.loading.set(false);
        this.error.set(
          err.status === 401 ? 'admin.badLogin' : err.status === 429 ? 'admin.tooMany' : 'admin.serverDown',
        );
      },
    });
  }
}
