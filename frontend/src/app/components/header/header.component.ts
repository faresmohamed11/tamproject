import { DOCUMENT } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, computed, inject, signal } from '@angular/core';
import { MenuItem, MenuLink } from '../../core/nav/menu';
import { LanguageService } from '../../core/i18n/language.service';
import { ContentService } from '../../core/services/content.service';
import { NavService } from '../../core/services/nav.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
  host: {
    '(window:scroll)': 'onScroll()',
    '(document:keydown.escape)': 'closeAll()',
  },
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  readonly i18n = inject(LanguageService);
  private readonly nav = inject(NavService);
  private readonly content = inject(ContentService);
  private readonly document = inject(DOCUMENT);

  readonly scrolled = signal(false);
  readonly hidden = signal(false); // header slides away when scrolling down
  readonly progress = signal(0);
  readonly active = signal('');
  readonly menuOpen = signal(false); // mobile drawer
  readonly openPanel = signal<string | null>(null); // desktop mega panel
  readonly mobileSection = signal<string | null>(null); // mobile accordion

  /** The whole menu, rebuilt when the API content arrives */
  readonly menu = computed<MenuItem[]>(() => {
    const c = this.content.content();
    const companies = c?.companies ?? [];
    const leaders = c?.leaders ?? [];
    const sectors = c?.sectors ?? [];
    const articles = c?.articles ?? [];

    return [
      {
        id: 'about',
        label: 'nav.about',
        section: 'about',
        intro: 'menu.about.intro',
        links: [
          { label: 'menu.aboutGroup', section: 'about' },
          { label: 'menu.glance', section: 'glance' },
          ...articles.map((a) => ({ text: a.title, hint: a.kind, section: 'articles', popup: { kind: 'article' as const, slug: a.slug } })),
        ],
        cardsTitle: 'menu.messages',
        cards: leaders.map((l) => ({
          text: l.title,
          hint: l.name,
          image: l.photo,
          imageStyle: 'photo' as const,
          section: 'leaders',
          popup: { kind: 'leader' as const, slug: l.slug },
        })),
      },
      {
        id: 'companies',
        label: 'nav.companies',
        section: 'companies',
        intro: 'menu.companies.intro',
        links: [{ label: 'menu.allCompanies', section: 'companies' }],
        cardsTitle: 'menu.subsidiaries',
        cards: companies.map((co) => ({
          text: co.name,
          hint: co.sector,
          image: co.logo,
          imageStyle: 'logo' as const,
          section: 'companies',
          popup: { kind: 'company' as const, slug: co.slug },
        })),
      },
      {
        id: 'sectors',
        label: 'nav.sectors',
        section: 'sectors',
        intro: 'menu.sectors.intro',
        links: [
          { label: 'menu.allSectors', section: 'sectors' },
          ...sectors.map((s) => ({ text: s.name, section: `sector-${s.slug}` })),
        ],
      },
      {
        id: 'partners',
        label: 'nav.partners',
        section: 'partners',
        intro: 'menu.partners.intro',
        links: [
          { label: 'menu.ourPartners', hintKey: 'menu.ourPartnersHint', section: 'partners' },
          { label: 'menu.partnership', hintKey: 'menu.partnershipHint', contactType: 'partnership' },
        ],
      },
      {
        id: 'profile',
        label: 'nav.profile',
        section: 'profile',
        intro: 'menu.profile.intro',
        links: [
          { label: 'menu.presentation', hintKey: 'menu.presentationHint', section: 'profile' },
          { label: 'menu.gallery', hintKey: 'menu.galleryHint', section: 'gallery' },
        ],
        cards: [{ label: 'menu.presentation', image: 'images/site/profile-cover.jpg', imageStyle: 'cover', section: 'profile' }],
      },
      {
        id: 'contact',
        label: 'nav.contact',
        section: 'contact',
        intro: 'menu.contact.intro',
        links: [
          { label: 'menu.contactDetails', hintKey: 'menu.contactDetailsHint', section: 'contact' },
          { label: 'menu.hours', hintKey: 'menu.hoursHint', section: 'hours' },
          { label: 'menu.whatsapp', hintKey: 'menu.whatsappHint', href: 'https://wa.me/97431336696' },
        ],
      },
    ];
  });

  private observer?: IntersectionObserver;
  private ticking = false;
  private lastY = 0;
  private closeTimer?: ReturnType<typeof setTimeout>;

  ngAfterViewInit(): void {
    this.onScroll();
    this.observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && this.active.set(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    for (const id of ['about', 'glance', 'articles', 'companies', 'sectors', 'leaders', 'partners', 'profile', 'gallery', 'contact']) {
      const section = this.document.getElementById(id);
      if (section) this.observer.observe(section);
    }
  }

  /** Which top item owns the section on screen (e.g. "leaders" belongs to "about") */
  isActive(item: MenuItem): boolean {
    const owner: Record<string, string> = {
      about: 'about', glance: 'about', articles: 'about', leaders: 'about',
      companies: 'companies', sectors: 'sectors', partners: 'partners',
      profile: 'profile', gallery: 'profile', contact: 'contact',
    };
    return owner[this.active()] === item.id;
  }

  onScroll(): void {
    if (this.ticking) return;
    this.ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      const max = this.document.documentElement.scrollHeight - window.innerHeight;
      this.scrolled.set(y > 20);
      this.progress.set(max > 0 ? y / max : 0);
      // hide when scrolling down past the hero, show again when scrolling up
      if (!this.openPanel() && !this.menuOpen()) this.hidden.set(y > 600 && y > this.lastY + 4);
      if (y < this.lastY - 4 || y < 600) this.hidden.set(false);
      this.lastY = y;
      this.ticking = false;
    });
  }

  // ---------- desktop mega panel ----------
  openOn(id: string): void {
    clearTimeout(this.closeTimer);
    this.openPanel.set(id);
  }

  closeSoon(): void {
    clearTimeout(this.closeTimer);
    this.closeTimer = setTimeout(() => this.openPanel.set(null), 180);
  }

  togglePanel(id: string): void {
    this.openPanel.update((cur) => (cur === id ? null : id));
  }

  // ---------- mobile drawer ----------
  toggleMenu(): void {
    const open = !this.menuOpen();
    this.menuOpen.set(open);
    this.document.documentElement.classList.toggle('no-scroll', open);
    this.document.documentElement.classList.toggle('menu-is-open', open);
  }

  toggleMobileSection(id: string): void {
    this.mobileSection.update((cur) => (cur === id ? null : id));
  }

  closeAll(): void {
    this.openPanel.set(null);
    this.menuOpen.set(false);
    this.document.documentElement.classList.remove('no-scroll', 'menu-is-open');
  }

  // ---------- following a link ----------
  go(link: MenuLink | MenuItem, event?: Event): void {
    event?.preventDefault();
    this.closeAll();

    const l = link as MenuLink;
    if (l.href) {
      window.open(l.href, '_blank', 'noopener');
      return;
    }
    if (l.contactType) {
      this.nav.contactWith(l.contactType);
      return;
    }
    if (link.section) this.nav.scrollTo(link.section);
    if (l.popup) {
      // open the popup after the scroll has started, so it feels connected
      setTimeout(() => this.nav.open(l.popup!.kind, l.popup!.slug), 350);
    }
  }

  /** Simple scroll to a section (logo, "Let's talk" button) */
  goSection(section: string, event: Event): void {
    event.preventDefault();
    this.closeAll();
    this.nav.scrollTo(section);
  }

  linkText(link: MenuLink): string {
    return link.label ? this.i18n.t(link.label) : this.i18n.pick(link.text);
  }

  linkHint(link: MenuLink): string {
    return link.hintKey ? this.i18n.t(link.hintKey) : this.i18n.pick(link.hint);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    clearTimeout(this.closeTimer);
  }
}
