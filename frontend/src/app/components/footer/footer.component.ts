import { Component, inject } from '@angular/core';
import { LanguageService } from '../../core/i18n/language.service';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="footer">
      <div class="container inner">
        <div class="brand">
          <a href="#top"><img src="images/site/tam-logo.webp" alt="TAM Holding Group" loading="lazy" /></a>
          <p class="muted">{{ i18n.t('footer.tagline') }}</p>
        </div>

        <ul class="socials">
          @for (s of socials; track s.name) {
            <li><a [href]="s.url" target="_blank" rel="noopener">{{ s.name }}</a></li>
          }
        </ul>

        <a href="#top" class="to-top" aria-label="Back to top">↑</a>
      </div>
      <div class="container bottom">
        <p class="muted">© {{ year }} Tam Holding Group W.L.L. {{ i18n.t('footer.rights') }}</p>
      </div>
    </footer>
  `,
  styles: `
    .footer { border-top: 1px solid var(--line); padding: 48px 0 24px; }
    .inner { display: flex; align-items: center; justify-content: space-between; gap: 32px; flex-wrap: wrap; }
    .brand { display: flex; align-items: center; gap: 24px; max-width: 520px; }
    .brand img { height: 64px; width: auto; flex-shrink: 0; }
    .brand .muted { font-size: 14px; }
    .socials { display: flex; flex-wrap: wrap; gap: 8px; }
    .socials a {
      display: inline-block;
      padding: 8px 14px;
      border-radius: 999px;
      border: 1px solid var(--line);
      font-size: 13px;
      color: var(--muted);
      transition: color 0.3s var(--ease), border-color 0.3s var(--ease);
    }
    .socials a:hover { color: var(--accent-2); border-color: var(--accent); }
    .bottom { margin-top: 32px; padding-top: 20px; border-top: 1px solid var(--line); }
    .bottom .muted { font-size: 13px; }
    .to-top {
      width: 44px; height: 44px;
      display: grid; place-items: center;
      border-radius: 50%;
      border: 1px solid var(--line);
      transition: background 0.3s var(--ease), color 0.3s var(--ease), transform 0.4s var(--ease);
    }
    .to-top:hover { background: var(--accent); color: var(--bg); transform: translateY(-4px); }
    @media (max-width: 600px) {
      .brand { flex-direction: column; align-items: flex-start; }
    }
  `,
})
export class FooterComponent {
  readonly i18n = inject(LanguageService);
  readonly year = new Date().getFullYear();

  readonly socials = [
    { name: 'Instagram', url: 'https://www.instagram.com/tamholdinggroup/' },
    { name: 'Facebook', url: 'https://www.facebook.com/people/Tam-Holding-Group/61593089611369/' },
    { name: 'TikTok', url: 'https://www.tiktok.com/@tam.holding.group' },
    { name: 'YouTube', url: 'https://www.youtube.com/@tamholdinggroup' },
    { name: 'Snapchat', url: 'https://www.snapchat.com/@tam-holding' },
  ];
}
