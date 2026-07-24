import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  HostListener,
  input,
  output,
} from '@angular/core';
import { IIcon, type IIconName } from '../icon';

export type IPillSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg';
export type IPillVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';

@Component({
  selector: 'i-pill',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IIcon],
  host: {
    'class': 'i-pill',
    '[attr.size]': 'size()',
    '[attr.variant]': 'variant()',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
  },
  template: `
    @if (icon()) {
      <i-icon [icon]="icon()!" [size]="size()" />
    }

    <span class="i-pill__content">
      <ng-content />
    </span>

    @if (closable()) {
      <button
        aria-label="Close"
        class="i-pill__close"
        type="button"
        [disabled]="disabled()"
        (click)="handleClose($event)"
      >
        ×
      </button>
    }
  `,
})
export class IPill {
  /**
   * ✅ Autocomplete for IIconName
   * ✅ Still allow any string (raw FA classes, custom classes, etc.)
   */
  icon = input<IIconName | (string & {}) | undefined>(undefined);

  size = input<IPillSize>('md');
  variant = input<IPillVariant>('default');

  disabled = input(false, { transform: booleanAttribute });

  /** show close button */
  closable = input(false, { transform: booleanAttribute });

  readonly onClose = output<MouseEvent>();
  readonly onClick = output<MouseEvent>();

  @HostListener('click', ['$event'])
  handleHostClick(e: MouseEvent): void {
    if (this.disabled()) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Ignore clicks originating from the close button
    const target = e.target as HTMLElement | null;
    if (target?.closest?.('.i-pill__close')) return;

    this.onClick.emit(e);
  }

  handleClose(e: MouseEvent): void {
    e.preventDefault();
    e.stopPropagation();
    if (this.disabled()) return;

    this.onClose.emit(e);
  }
}
