// The main menu: top-level items and their sub-items (mega menu).
// Each link either scrolls to a section, or opens a popup, or both.
import { TranslationKey } from '../i18n/translations';
import { Localized } from '../models/content.models';
import { PopupKind } from '../services/nav.service';

export interface MenuLink {
  /** fixed text from translations.ts ... */
  label?: TranslationKey;
  /** ... or text that comes from the API (company names etc.) */
  text?: Localized;
  /** small grey line under the link */
  hint?: Localized;
  hintKey?: TranslationKey;
  /** section id to scroll to */
  section?: string;
  /** popup to open */
  popup?: { kind: PopupKind; slug: string };
  /** pre-select a contact form type */
  contactType?: string;
  /** external link */
  href?: string;
  /** small image shown with the link (logo / photo) */
  image?: string;
  /** "logo" images sit on a white chip, "photo" images fill a circle */
  imageStyle?: 'logo' | 'photo' | 'cover';
}

export interface MenuItem {
  id: string;
  label: TranslationKey;
  section: string;
  /** short intro text shown at the start of the panel */
  intro: TranslationKey;
  links: MenuLink[];
  /** optional second column with image cards */
  cardsTitle?: TranslationKey;
  cards?: MenuLink[];
}
