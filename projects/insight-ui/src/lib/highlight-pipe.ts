import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'highlight',
  standalone: true,
})
export class IHighlightPipe implements PipeTransform {
  transform(value: string, search: string): string {
    if (!value || !search) {
      return value;
    }

    const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    const regex = new RegExp(escaped, 'gi');

    return value.replace(regex, (match: string): string => {
      return `<span class="highlight-search">${match}</span>`;
    });
  }
}
