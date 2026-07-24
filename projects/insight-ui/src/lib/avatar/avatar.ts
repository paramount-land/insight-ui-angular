import { Component, HostBinding, computed, input } from '@angular/core';
import { IIcon, type IIconSize } from '../icon';

const SIZE_PRESETS: Record<IIconSize, number> = {
  '3xs': 12,
  '2xs': 16,
  xs: 20,
  sm: 32,
  md: 48,
  lg: 64,
  xl: 96,
  '2xl': 128,
  '3xl': 160,
  '4xl': 200
};

function resolveIconSizeFromPx(px: number): IIconSize {
  if (px <= 24) return 'sm';
  if (px <= 40) return 'md';
  if (px <= 64) return 'lg';
  if (px <= 96) return 'xl';
  if (px <= 128) return '2xl';
  if (px <= 160) return '3xl';
  return '4xl';
}

@Component({
  selector: 'i-avatar',
  standalone: true,
  imports: [IIcon],
  template: `
    @if (!hasError && src()) {
      <img [alt]="alt() ?? ''" [src]="src()!" (error)="onImgError()" />
    } @else if (fallbackSrc() && !hasFallbackError) {
      <img [alt]="alt() ?? ''" [src]="fallbackSrc()!" (error)="onFallbackError()" />
    } @else {
      <i-icon icon="user" [size]="resolvedIconSize()" />
    }
  `
})
export class IAvatar {
  readonly src = input<string | null | undefined>();
  readonly alt = input<string | undefined>();
  readonly size = input<number | IIconSize>(40);
  readonly shape = input<'circle' | 'square' | 'rounded-square'>('circle');
  readonly fallbackSrc = input<string | null | undefined>();
  readonly className = input<string | undefined>();

  protected hasError = false;
  protected hasFallbackError = false;

  @HostBinding('class.i-avatar') readonly baseClass = true;

  @HostBinding('attr.data-shape')
  get attrShape(): string {
    return this.shape();
  }

  @HostBinding('style.width.px')
  @HostBinding('style.height.px')
  get resolvedSizePx(): number {
    const s = this.size();
    if (typeof s === 'number') return s;
    return SIZE_PRESETS[s] ?? 40;
  }

  @HostBinding('class')
  get hostClass(): string | undefined {
    return this.className();
  }

  readonly resolvedIconSize = computed((): IIconSize => {
    const s = this.size();
    if (typeof s === 'string') return s;
    return resolveIconSizeFromPx(s);
  });

  protected onImgError(): void {
    this.hasError = true;
  }

  protected onFallbackError(): void {
    this.hasFallbackError = true;
  }
}
