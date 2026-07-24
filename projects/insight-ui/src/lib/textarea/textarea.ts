import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  ElementRef,
  forwardRef,
  HostListener,
  inject,
  Input,
  OnDestroy,
  ViewChild
} from '@angular/core';
import { ControlValueAccessor, FormGroupDirective, NG_VALUE_ACCESSOR, NgControl } from '@angular/forms';
import { Subscription } from 'rxjs';
import type { IFormControlErrorMessage } from '../interfaces';
import { isControlRequired, resolveControlErrorMessage } from '../interfaces';

@Component({
  selector: 'i-textarea',
  standalone: true,
  template: `<textarea
    #textareaRef
    [attr.aria-invalid]="invalid ? 'true' : null"
    [disabled]="isDisabled"
    [placeholder]="placeholder"
    [readonly]="readonly"
    [rows]="rows"
    [value]="_value ?? ''"
    (blur)="handleBlur()"
    (input)="handleInput($event)"></textarea>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => ITextArea),
      multi: true
    }
  ]
})
export class ITextArea implements ControlValueAccessor {
  @Input() placeholder = '';

  /** Whether the textarea is read-only. */
  @Input() readonly = false;

  @Input() rows = 3;

  @Input() invalid = false;

  @Input()
  get value(): string | null {
    return this._value;
  }
  set value(v: string | null) {
    this._value = v ?? '';
  }

  @ViewChild('textareaRef') textareaRef!: ElementRef<HTMLTextAreaElement>;

  /** Internal value storage. */
  protected _value: string | null = null;

  /** Current disabled state. */
  isDisabled = false;

  @Input()
  get disabled(): boolean {
    return this.isDisabled;
  }
  set disabled(value: boolean) {
    this.isDisabled = value;
  }

  private onChange: (value: string | null) => void = (): void => {};

  private onTouched: () => void = (): void => {};

  writeValue(value: string | null): void {
    this._value = value ?? '';
  }

  registerOnChange(fn: (value: string | null) => void): void {
    this.onChange = fn;
  }

  /**
   * Registers a callback function that should be called when the control is touched.
   * Part of the ControlValueAccessor interface.
   *
   * @param fn - The callback function
   */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /**
   * Sets the disabled state of the control.
   * Part of the ControlValueAccessor interface.
   *
   * @param isDisabled - Whether the control should be disabled
   */
  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  handleInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement;
    this._value = target.value;
    this.onChange(this._value);
  }

  handleBlur(): void {
    this.onTouched();
  }

  @HostListener('click')
  handleHostClick(): void {
    if (!this.isDisabled && this.textareaRef) {
      this.textareaRef.nativeElement.focus();
    }
  }
}

@Component({
  selector: 'i-fc-textarea',
  standalone: true,
  imports: [ITextArea],
  template: `@if (label) {
      <label class="i-fc-textarea__label" (click)="focusInnerTextarea()">
        {{ label }} :
        @if (required) {
          <span class="i-fc-textarea__required">*</span>
        }
      </label>
    }

    <i-textarea
      [disabled]="isDisabled"
      [invalid]="controlInvalid"
      [placeholder]="placeholder"
      [readonly]="readonly"
      [rows]="rows"
      [value]="_value"
      (focusout)="handleInnerFocusOut()"
      (input)="handleInnerInput($event)" />

    @if (controlInvalid && resolvedErrorText) {
      <div class="i-fc-textarea__error">
        {{ resolvedErrorText }}
      </div>
    }`,
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IFCTextArea implements ControlValueAccessor, OnDestroy {
  @ViewChild(ITextArea) innerTextarea!: ITextArea;

  private readonly cdr = inject(ChangeDetectorRef);

  private readonly ngControl = inject(NgControl, { self: true, optional: true });

  /** Optional FormGroupDirective for form submission tracking. */
  private readonly formDir = inject(FormGroupDirective, { optional: true });

  /** Subscription to form submit events. */
  private submitSub?: Subscription;

  /** Label text displayed above the textarea. */
  @Input() label = '';

  /** Placeholder text for the textarea. */
  @Input() placeholder = '';

  /** Whether the textarea is read-only. */
  @Input() readonly = false;

  /** Number of visible text rows. */
  @Input() rows = 3;

  /** Custom error messages for validation errors. */
  @Input() errorMessage?: IFormControlErrorMessage;

  /**
   * Value of the textarea.
   * Supports both two-way binding and form control usage.
   */
  @Input()
  get value(): string | null {
    return this._value;
  }
  set value(v: string | null) {
    this._value = v ?? '';
    this.cdr.markForCheck();
  }

  /** Internal value storage. */
  protected _value: string | null = null;

  /** Current disabled state. */
  isDisabled = false;

  /** ControlValueAccessor change callback. */
  private onChange: (v: string | null) => void = (): void => {
    // Intentionally empty until registered
  };

  /** ControlValueAccessor touched callback. */
  private onTouched: () => void = (): void => {
    // Intentionally empty until registered
  };

  /**
   * Constructor that sets up form control integration.
   * Registers this component as the value accessor and subscribes to form submit events.
   */
  constructor() {
    // Register as the value accessor for the NgControl
    if (this.ngControl) {
      this.ngControl.valueAccessor = this;
    }

    // Subscribe to form submit events to trigger validation display
    if (this.formDir) {
      this.submitSub = this.formDir.ngSubmit.subscribe((): void => {
        this.cdr.markForCheck();
      });
    }
  }

  /**
   * Cleanup lifecycle hook.
   * Unsubscribes from form submit events.
   */
  ngOnDestroy(): void {
    this.submitSub?.unsubscribe();
  }

  /**
   * Writes a new value from the form model into the view.
   * Part of the ControlValueAccessor interface.
   *
   * @param v - The new textarea value
   */
  writeValue(v: string | null): void {
    this._value = v ?? '';
    this.cdr.markForCheck();
  }

  /**
   * Registers a callback function that should be called when the control's value changes.
   * Part of the ControlValueAccessor interface.
   *
   * @param fn - The callback function
   */
  registerOnChange(fn: (v: string | null) => void): void {
    this.onChange = fn;
  }

  /**
   * Registers a callback function that should be called when the control is touched.
   * Part of the ControlValueAccessor interface.
   *
   * @param fn - The callback function
   */
  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  /**
   * Sets the disabled state of the control.
   * Part of the ControlValueAccessor interface.
   *
   * @param isDisabled - Whether the control should be disabled
   */
  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
    this.cdr.markForCheck();
  }

  /**
   * Handles input events from the inner textarea component.
   * Propagates the value change to the form control.
   *
   * @param event - The input event from the inner textarea
   */
  handleInnerInput(event: Event): void {
    const target = event.target as HTMLTextAreaElement | null;
    const v = target?.value ?? '';
    this._value = v;
    this.onChange(this._value);
    this.cdr.markForCheck();
  }

  /**
   * Handles focus-out events from the inner textarea.
   * Marks the control as touched.
   */
  handleInnerFocusOut(): void {
    this.onTouched();
    this.cdr.markForCheck();
  }

  /**
   * Focuses the inner textarea element.
   * Called when clicking on the label.
   */
  focusInnerTextarea(): void {
    if (!this.isDisabled && this.innerTextarea?.textareaRef) {
      this.innerTextarea.textareaRef.nativeElement.focus();
    }
  }

  /**
   * Determines if the control is invalid and should show error messages.
   * Considers form submission state and control touched/dirty state.
   *
   * @returns True if the control should display as invalid
   */
  get controlInvalid(): boolean {
    const c = this.ngControl?.control;
    if (!c) {
      return false;
    }

    if (this.formDir) {
      return c.invalid && !!this.formDir.submitted;
    }
    return c.invalid && (c.dirty || c.touched);
  }

  /**
   * Checks if the control has a required validator.
   *
   * @returns True if the control is required
   */
  get required(): boolean {
    return isControlRequired(this.ngControl, this.errorMessage);
  }

  /**
   * Gets the resolved error message for the current validation state.
   *
   * @returns The error message to display, or null if no error
   */
  get resolvedErrorText(): string | null {
    return resolveControlErrorMessage(this.ngControl, this.label, this.errorMessage);
  }
}
