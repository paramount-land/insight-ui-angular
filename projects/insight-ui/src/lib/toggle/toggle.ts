import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  EventEmitter,
  forwardRef,
  HostBinding,
  HostListener,
  Input,
  Output,
  ViewChild
} from '@angular/core';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

const INTERACTIVE_SELECTOR_PARTS: readonly string[] = [
  'a',
  'button',
  'input',
  'textarea',
  'select',
  'label',
  '[role="button"]',
  '[role="link"]',
  '[role="switch"]',
  '[contenteditable="true"]',
  '[tabindex]:not([tabindex="-1"])'
] as const;

const INTERACTIVE_SELECTOR: string = INTERACTIVE_SELECTOR_PARTS.join(',');

export type IToggleSize = 'xs' | 'sm' | 'md' | 'lg';

@Component({
  selector: 'i-toggle',
  standalone: true,
  template: `
    <input
      #input
      class="i-toggle__input"
      type="checkbox"
      [checked]="checked"
      [disabled]="disabled"
      (blur)="handleBlur()"
      (change)="handleNativeChange($event)" />

    <span class="i-toggle__thumb"></span>

    <span class="i-toggle__label">
      <ng-content />
    </span>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => IToggle),
      multi: true
    }
  ]
})
export class IToggle implements ControlValueAccessor {
  @Input() disabled = false;

  @Input() labelPosition: 'left' | 'right' = 'right';

  @Input() size: IToggleSize = 'md';

  checked = false;

  @Output() readonly onChange = new EventEmitter<boolean>();

  @Output() readonly onTouched = new EventEmitter<void>();

  @ViewChild('input', { static: true }) inputRef!: ElementRef<HTMLInputElement>;

  @HostBinding('class.i-toggle') readonly baseClass = true;

  @HostBinding('class.i-toggle__active')
  get activeClass(): boolean {
    return this.checked;
  }

  @HostBinding('class.i-toggle__disabled')
  get disabledClass(): boolean {
    return this.disabled;
  }

  @HostBinding('class.i-toggle__label-left')
  get labelLeftClass(): boolean {
    return this.labelPosition === 'left';
  }

  @HostBinding('style.--i-toggle-height')
  get toggleHeight(): string | null {
    return this.size !== 'md' ? `var(--i-size-${this.size})` : null;
  }

  @HostBinding('style.--i-toggle-width')
  get toggleWidth(): string | null {
    return this.size !== 'md' ? `calc(var(--i-size-${this.size}) * 1.75)` : null;
  }

  @HostBinding('style.--i-toggle-handle-size')
  get toggleHandleSize(): string | null {
    return this.size !== 'md' ? `calc(var(--i-size-${this.size}) - (var(--i-toggle-padding) * 2))` : null;
  }

  private cvaOnChange: (v: boolean) => void = (): void => {};

  private cvaOnTouched: () => void = (): void => {};

  writeValue(value: boolean | null): void {
    this.checked = !!value;

    if (this.inputRef) {
      this.inputRef.nativeElement.checked = this.checked;
    }
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.cvaOnChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.cvaOnTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
    if (this.inputRef) {
      this.inputRef.nativeElement.disabled = isDisabled;
    }
  }

  handleNativeChange(e: Event): void {
    if (this.disabled) {
      return;
    }

    const input = e.target as HTMLInputElement;
    const next = !!input.checked;

    this.checked = next;

    this.cvaOnChange(next);
    this.onChange.emit(next);
  }

  handleBlur(): void {
    this.cvaOnTouched();
    this.onTouched.emit();
  }

  private isInteractiveElement(el: HTMLElement | null): boolean {
    if (!el) {
      return false;
    }

    const tag = el.tagName.toLowerCase();

    if (
      tag === 'a' ||
      tag === 'button' ||
      tag === 'input' ||
      tag === 'textarea' ||
      tag === 'select' ||
      tag === 'label'
    ) {
      return true;
    }

    const role = el.getAttribute('role');
    if (role === 'button' || role === 'link' || role === 'switch') {
      return true;
    }

    if (el.isContentEditable) {
      return true;
    }

    const tabindex = el.getAttribute('tabindex');
    if (tabindex !== null && tabindex !== '-1') {
      return true;
    }

    return false;
  }

  @HostListener('click', ['$event'])
  onHostClick(e: MouseEvent): void {
    if (this.disabled) {
      return;
    }

    const target = e.target as HTMLElement | null;

    if (target?.tagName.toLowerCase() === 'input') {
      return;
    }

    if (target && (this.isInteractiveElement(target) || target.closest(INTERACTIVE_SELECTOR))) {
      return;
    }

    this.inputRef.nativeElement.click();
  }
}
