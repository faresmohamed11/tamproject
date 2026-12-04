import { HttpErrorResponse } from '@angular/common/http';
import { Component, effect, inject, signal } from '@angular/core';
import { AccentTextComponent } from '../../shared/accent-text.component';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { LanguageService } from '../../core/i18n/language.service';
import { TranslationKey } from '../../core/i18n/translations';
import { ContactService, Inquiry, InquiryType } from '../../core/services/contact.service';
import { RevealDirective } from '../../shared/directives/reveal.directive';
import { NavService } from '../../core/services/nav.service';

type Status = 'idle' | 'sending' | 'ok' | 'invalid' | 'fail' | 'tooMany';

@Component({
  selector: 'app-contact',
  imports: [AccentTextComponent, ReactiveFormsModule, RevealDirective],
  templateUrl: './contact.component.html',
  styleUrl: './contact.component.css',
})
export class ContactComponent {
  readonly i18n = inject(LanguageService);
  private readonly contact = inject(ContactService);
  private readonly fb = inject(FormBuilder);

  readonly types: InquiryType[] = ['investment', 'partnership', 'companies', 'careers', 'media', 'general'];
  readonly status = signal<Status>('idle');

  /** Reactive form: each field with its validation rules */
  readonly form = this.fb.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    company: ['', Validators.maxLength(120)],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(160)]],
    phone: ['', Validators.maxLength(30)],
    type: ['' as InquiryType | '', Validators.required],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(2000)]],
    website: [''], // honeypot
  });

  private readonly nav = inject(NavService);

  /** Is the office open right now? (Sat–Thu 10:00–18:30, Doha time = UTC+3) */
  readonly openNow = signal(this.isOpen());

  constructor() {
    // "Partnership enquiries" in the menu pre-selects the inquiry type
    effect(() => {
      const type = this.nav.contactType();
      if (type && this.types.includes(type as InquiryType)) {
        this.form.controls.type.setValue(type as InquiryType);
        this.nav.contactType.set('');
      }
    });
    setInterval(() => this.openNow.set(this.isOpen()), 60_000);
  }

  private isOpen(): boolean {
    const doha = new Date(Date.now() + 3 * 3600_000); // shift to UTC+3, then read UTC fields
    const day = doha.getUTCDay(); // 5 = Friday
    const minutes = doha.getUTCHours() * 60 + doha.getUTCMinutes();
    return day !== 5 && minutes >= 10 * 60 && minutes < 18 * 60 + 30;
  }

  /** Show a field as red only after the user touched it or pressed submit */
  invalid(name: keyof Inquiry): boolean {
    const control = this.form.controls[name];
    return control.invalid && (control.touched || control.dirty);
  }

  typeLabel(type: InquiryType): TranslationKey {
    return `f.${type}`;
  }

  statusText(): string {
    const map: Record<Status, TranslationKey | null> = {
      idle: null,
      sending: 'f.sending',
      ok: 'f.ok',
      invalid: 'f.invalid',
      fail: 'f.fail',
      tooMany: 'f.tooMany',
    };
    const key = map[this.status()];
    return key ? this.i18n.t(key) : '';
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.status.set('invalid');
      return;
    }

    this.status.set('sending');
    this.contact.send(this.form.getRawValue()).subscribe({
      next: () => {
        this.form.reset();
        this.status.set('ok');
      },
      error: (err: HttpErrorResponse) => {
        if (err.status === 400 && err.error?.errors) {
          // the server found invalid fields: mark them red
          for (const field of Object.keys(err.error.errors)) {
            this.form.get(field)?.setErrors({ server: true });
            this.form.get(field)?.markAsTouched();
          }
          this.status.set('invalid');
        } else if (err.status === 429) {
          this.status.set('tooMany');
        } else {
          this.status.set('fail');
        }
      },
    });
  }
}
