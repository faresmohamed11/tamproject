import { Component, input } from '@angular/core';
import { AccentPipe } from './pipes/accent.pipe';

/**
 * Prints a title where words between *stars* get the blue gradient accent.
 * Usage: <h2 class="h2"><app-accent [text]="i18n.t('about.title')" /></h2>
 */
@Component({
  selector: 'app-accent',
  imports: [AccentPipe],
  template: `@for (part of text() | accent; track $index) {<span [class.accent]="part.accent">{{ part.text }}</span>}`,
  styles: `:host { display: contents; }`,
})
export class AccentTextComponent {
  readonly text = input.required<string>();
}
