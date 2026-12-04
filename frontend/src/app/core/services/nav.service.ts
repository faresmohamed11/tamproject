import { DOCUMENT } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';

export type PopupKind = 'company' | 'leader' | 'article';

/**
 * Lets any part of the page (menu, footer, buttons) ask for:
 *  - a smooth scroll to a section
 *  - a popup to open (company details, leader message, article)
 *  - the contact form to pre-select an inquiry type
 */
@Injectable({ providedIn: 'root' })
export class NavService {
  private readonly document = inject(DOCUMENT);

  /** Components watch this and open their popup when it matches them */
  readonly popupRequest = signal<{ kind: PopupKind; slug: string } | null>(null);

  /** The contact form watches this to pre-select a type */
  readonly contactType = signal<string>('');

  scrollTo(id: string): void {
    const el = id === 'top' ? this.document.body : this.document.getElementById(id);
    if (!el) return;
    const headerOffset = 72;
    const target = () => (id === 'top' ? 0 : el.getBoundingClientRect().top + window.scrollY - headerOffset);
    window.scrollTo({ top: target(), behavior: 'smooth' });

    // Images above the target may finish loading while we scroll and push it down.
    // Check again after the scroll and correct if we landed in the wrong place.
    // ("scrollend" fires when the smooth scroll has finished; the timeout is a fallback)
    clearTimeout(this.fixTimer);
    const fix = () => {
      clearTimeout(this.fixTimer);
      if (Math.abs(target() - window.scrollY) > 24) window.scrollTo({ top: target(), behavior: 'smooth' });
    };
    window.addEventListener('scrollend', fix, { once: true });
    this.fixTimer = setTimeout(() => {
      window.removeEventListener('scrollend', fix);
      fix();
    }, 2500);
  }

  private fixTimer?: ReturnType<typeof setTimeout>;

  open(kind: PopupKind, slug: string): void {
    this.popupRequest.set({ kind, slug });
  }

  /** Called by a component after it opened its popup */
  consume(): void {
    this.popupRequest.set(null);
  }

  contactWith(type: string): void {
    this.contactType.set(type);
    this.scrollTo('contact');
  }
}
