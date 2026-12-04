import { Pipe, PipeTransform } from '@angular/core';

export interface TextPart {
  text: string;
  accent: boolean;
}

/**
 * Splits "Building the *next* generation" into parts, so words between
 * *stars* can get the gold italic style:
 *   @for (part of title | accent; track $index) { <span [class.accent]="part.accent">{{ part.text }}</span> }
 */
@Pipe({ name: 'accent' })
export class AccentPipe implements PipeTransform {
  transform(value: string | null | undefined): TextPart[] {
    if (!value) return [];
    return value
      .split('*')
      .map((text, i) => ({ text, accent: i % 2 === 1 }))
      .filter((p) => p.text);
  }
}
