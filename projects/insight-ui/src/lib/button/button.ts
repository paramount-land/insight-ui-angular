import { NgTemplateOutlet } from '@angular/common';
import { booleanAttribute, ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IIcon, IIconName } from '../icon/icon';
import { IUISize, IUIVariant } from '../interfaces';
import { ILoading } from '../loading/loading';

export type IButtonType = 'button' | 'submit' | 'reset';
export type IButtonSize = Extract<IUISize, '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg'>;
export type IButtonVariant = Extract<IUIVariant, 'primary' | 'warning' | 'danger' | 'success' | 'outline'>;

@Component({
  selector: 'i-button',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgTemplateOutlet, RouterLink, ILoading, IIcon],
  template: `
    @if (routerLink()) {
      <a
        class="i-button-inner"
        [attr.aria-disabled]="isDisabled() ? 'true' : null"
        [attr.rel]="computedRel()"
        [attr.target]="target()"
        [fragment]="fragment()"
        [queryParams]="queryParams()"
        [routerLink]="routerLink()"
        [state]="state()"
        (click)="handleClick($event)">
        <ng-container *ngTemplateOutlet="content" />
      </a>

    } @else if (href()) {
      <a
        class="i-button-inner"
        [attr.aria-disabled]="isDisabled() ? 'true' : null"
        [attr.href]="isDisabled() ? null : href()"
        [attr.rel]="computedRel()"
        [attr.target]="target()"
        (click)="handleClick($event)">
        <ng-container *ngTemplateOutlet="content" />
      </a>

    } @else {
      <button class="i-button-inner" [disabled]="isDisabled()" [type]="type()" (click)="handleClick($event)">
        <ng-container *ngTemplateOutlet="content" />
      </button>
    }

    <ng-template #content>
      @if (loading()) {
        <i-loading [label]="loadingText()" [light]="variant() !== 'outline'" />
      } @else {
        @if (icon()) {
          <i-icon [icon]="icon()!" [size]="size()" />
        }
        <ng-content />
      }
    </ng-template>
  `,
  host: {
    '[attr.variant]': 'variant()',
    '[attr.size]': 'size()',
    '[attr.aria-disabled]': 'isDisabled() ? "true" : null',
    '[attr.aria-busy]': 'loading() ? "true" : null',
    '[attr.data-mode]': 'mode()'
  }
})
export class IButton {
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });

  readonly type = input<IButtonType>('button');
  readonly loadingText = input<string>('');

  readonly variant = input<IButtonVariant>('primary');
  readonly size = input<IButtonSize>('md');
  readonly icon = input<IIconName | (string & {}) | undefined>(undefined);

  readonly routerLink = input<any[] | string | undefined>(undefined);
  readonly queryParams = input<Record<string, any> | undefined>(undefined);
  readonly fragment = input<string | undefined>(undefined);
  readonly state = input<any>(undefined);

  readonly href = input<string | undefined>(undefined);
  readonly target = input<'_blank' | '_self' | '_parent' | '_top' | undefined>(undefined);
  readonly rel = input<string | undefined>(undefined);

  readonly onClick = output<MouseEvent>();

  protected readonly isDisabled = computed(() => this.disabled() || this.loading());

  protected readonly computedRel = computed(() => {
    const targetValue = this.target();
    const relValue = this.rel();
    if (targetValue === '_blank') {
      return relValue ?? 'noopener noreferrer';
    }
    return relValue ?? null;
  });

  protected readonly mode = computed(() => {
    if (this.routerLink()) return 'router';
    if (this.href()) return 'anchor';
    return 'button';
  });

  handleClick(event: MouseEvent): void {
    if (this.isDisabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }

    this.onClick.emit(event);
  }
}
