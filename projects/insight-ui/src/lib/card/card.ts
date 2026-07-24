import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  input,
  isDevMode,
  NgModule,
  output,
} from '@angular/core';
import { RouterLink } from '@angular/router';

type RouterLinkInput = string | any[] | undefined;

@Component({
  selector: 'i-card',
  standalone: true,
  imports: [RouterLink, NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #content>
      <ng-content />
    </ng-template>

    @if (useRouterLink()) {
      <a
        class="i-card"
        [attr.aria-disabled]="disabled() ? 'true' : null"
        [attr.rel]="relAttr()"
        [attr.tabindex]="disabled() ? -1 : null"
        [attr.target]="target() ?? null"
        [fragment]="fragment()"
        [queryParams]="queryParams()"
        [replaceUrl]="replaceUrl()"
        [routerLink]="routerLink()!"
        [skipLocationChange]="skipLocationChange()"
        [state]="state()"
        (click)="handleClick($event)"
      >
        <ng-container [ngTemplateOutlet]="content" />
      </a>
    } @else {
      <a
        class="i-card"
        [attr.aria-disabled]="disabled() ? 'true' : null"
        [attr.href]="hrefAttr()"
        [attr.rel]="relAttr()"
        [attr.tabindex]="disabled() ? -1 : null"
        [attr.target]="target() ?? null"
        (click)="handleClick($event)"
      >
        <ng-container [ngTemplateOutlet]="content" />
      </a>
    }
  `,
})
export class ICard {
  readonly href = input<string | null | undefined>(undefined);

  readonly routerLink = input<RouterLinkInput>(undefined);

  readonly queryParams = input<Record<string, any> | null | undefined>(undefined);
  readonly fragment = input<string | undefined>(undefined);
  readonly replaceUrl = input<boolean>(false);
  readonly skipLocationChange = input<boolean>(false);
  readonly state = input<Record<string, any> | undefined>(undefined);

  readonly target = input<'_self' | '_blank' | '_parent' | '_top' | string | undefined>(undefined);
  readonly rel = input<string | null | undefined>(undefined);

  readonly disabled = input<boolean>(false);

  readonly onClick = output<MouseEvent>();

  protected readonly useRouterLink = computed(() => {
    if (this.disabled()) return false;
    const link = this.routerLink();
    return link !== undefined && link !== null && link !== '';
  });

  constructor() {
    if (isDevMode()) {
      effect(() => {
        const hasHref = !!this.href();
        const link = this.routerLink();
        const hasRouter = link !== undefined && link !== null && link !== '';

        if (hasHref && hasRouter) {
          console.warn('[i-card] Do not use `href` and `routerLink` together. Choose one.', this);
        }
      });
    }
  }

  protected readonly relAttr = computed(() => {
    const relValue = this.rel();
    if (relValue) return relValue;
    const targetValue = this.target();
    if ((targetValue ?? '').toLowerCase() === '_blank') return 'noopener noreferrer';
    return null;
  });

  protected readonly hrefAttr = computed(() => {
    if (this.disabled()) return null;
    return this.href() ?? null;
  });

  handleClick(ev: MouseEvent): void {
    if (this.disabled()) {
      ev.preventDefault();
      ev.stopPropagation();
      return;
    }

    this.onClick.emit(ev);

    const hasHref = !!this.href();
    const hasRouter = this.useRouterLink();

    if (!hasHref && !hasRouter) {
      ev.preventDefault();
    }
  }
}

@Component({
  selector: 'i-card-image',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<img alt="card-image" [src]="src()" />`,
})
export class ICardImage {
  readonly src = input.required<string>();
}

@Component({
  selector: 'i-card-body',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content />`,
})
export class ICardBody {}

@Component({
  selector: 'i-card-footer',
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `<ng-content />`,
})
export class ICardFooter {}

@NgModule({
  imports: [ICard, ICardBody, ICardFooter, ICardImage],
  exports: [ICard, ICardBody, ICardFooter, ICardImage],
})
export class ICardModule {}
