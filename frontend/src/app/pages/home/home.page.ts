import { Component, OnInit, inject } from '@angular/core';
import { AboutComponent } from '../../components/about/about.component';
import { ArticlesComponent } from '../../components/articles/articles.component';
import { CompaniesComponent } from '../../components/companies/companies.component';
import { ContactComponent } from '../../components/contact/contact.component';
import { CursorComponent } from '../../components/cursor/cursor.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { GalleryComponent } from '../../components/gallery/gallery.component';
import { GlanceComponent } from '../../components/glance/glance.component';
import { HeaderComponent } from '../../components/header/header.component';
import { HeroComponent } from '../../components/hero/hero.component';
import { IntroComponent } from '../../components/intro/intro.component';
import { LeadersComponent } from '../../components/leaders/leaders.component';
import { PartnersComponent } from '../../components/partners/partners.component';
import { ProfileComponent } from '../../components/profile/profile.component';
import { SectorsComponent } from '../../components/sectors/sectors.component';
import { StrategyComponent } from '../../components/strategy/strategy.component';
import { ContentService } from '../../core/services/content.service';
import { NavService } from '../../core/services/nav.service';

@Component({
  selector: 'app-home-page',
  imports: [
    IntroComponent,
    CursorComponent,
    HeaderComponent,
    HeroComponent,
    AboutComponent,
    GlanceComponent,
    StrategyComponent,
    ArticlesComponent,
    CompaniesComponent,
    SectorsComponent,
    LeadersComponent,
    PartnersComponent,
    ProfileComponent,
    GalleryComponent,
    ContactComponent,
    FooterComponent,
  ],
  template: `
    <app-intro />
    <app-cursor />
    <app-header />
    <main>
      <app-hero />
      <app-about />
      <app-glance />
      <app-strategy />
      <app-articles />
      <app-companies />
      <app-sectors />
      <app-leaders />
      <app-partners />
      <app-profile />
      <app-gallery />
      <app-contact />
    </main>
    <app-footer />
  `,
  host: { '(document:click)': 'onLinkClick($event)' },
})
export class HomePage implements OnInit {
  private readonly content = inject(ContentService);
  private readonly nav = inject(NavService);

  ngOnInit(): void {
    this.content.load(); // fetch companies, leaders, partners, sectors, articles, albums

    // Opened with a link like /#companies: scroll there once the page is drawn
    const hash = location.hash.slice(1);
    if (hash) setTimeout(() => this.nav.scrollTo(hash), 600);
  }

  /**
   * Any <a href="#section"> on the page: smooth-scroll ourselves.
   * (Letting the browser change the URL hash makes the Angular router
   *  re-navigate and jump back to the top — that was the "menu doesn't work" bug.)
   */
  onLinkClick(event: MouseEvent): void {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey) return;
    const link = (event.target as HTMLElement).closest('a');
    const href = link?.getAttribute('href');
    if (!href || !href.startsWith('#') || href.length < 2) return;
    event.preventDefault();
    this.nav.scrollTo(href.slice(1));
  }
}
