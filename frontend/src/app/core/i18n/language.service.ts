import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';
import { Lang, TRANSLATIONS, TranslationKey } from './translations';

const STORAGE_KEY = 'lang';

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);

  /** Current language. It's a signal, so the UI updates when it changes. */
  readonly lang = signal<Lang>(this.readSaved());

  constructor() {
    // Whenever lang changes: update <html lang dir> and remember the choice
    effect(() => {
      const lang = this.lang();
      const html = this.document.documentElement;
      html.lang = lang;
      html.dir = lang === 'ar' ? 'rtl' : 'ltr';
      try {
        localStorage.setItem(STORAGE_KEY, lang);
      } catch {
        /* storage blocked — ignore */
      }
    });
  }

  /** Translate a key into the current language */
  t(key: TranslationKey): string {
    return TRANSLATIONS[this.lang()][key];
  }

  /** Pick the right language from a { en, ar } object coming from the API */
  pick(value: { en: string; ar: string } | null | undefined): string {
    if (!value) return '';
    return value[this.lang()] || value.en;
  }

  toggle(): void {
    this.lang.update((l) => (l === 'en' ? 'ar' : 'en'));
  }

  private readSaved(): Lang {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  }
}
