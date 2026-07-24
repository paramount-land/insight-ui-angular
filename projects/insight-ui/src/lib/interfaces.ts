import { AbstractControl, NgControl, ValidationErrors, Validators } from '@angular/forms';

export type IFormControlErrorMessage = Partial<{
  readonly required: string;
  readonly requiredTrue: string;
  readonly minlength: string;
  readonly maxlength: string;
  readonly pattern: string;
  readonly email: string;
  readonly min: string;
  readonly max: string;
}> & {
  readonly [key: string]: string | undefined;
};

export type IUISize = '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export type IUIVariant = 'primary' | 'info' | 'warning' | 'danger' | 'success' | 'outline';

export interface IErrorContext {
  readonly label: string;
  readonly error: ValidationErrors | null;
  readonly control: AbstractControl | null;
}

const DEFAULT_ERROR_FACTORIES: Readonly<Record<string, (ctx: IErrorContext) => string>> = {
  required: ({ label }) => `${label || 'This field'} is required.`,
  requiredTrue: ({ label }) => `Please confirm ${label || 'this field'}.`,
  minlength: ({ label, error }) =>
    `${label || 'This field'} must be at least ${error?.['requiredLength']} characters (currently ${
      error?.['actualLength']
    }).`,
  maxlength: ({ label, error }) =>
    `${label || 'This field'} must be at most ${error?.['requiredLength']} characters (currently ${
      error?.['actualLength']
    }).`,
  pattern: ({ label }) => `${label || 'This field'} format is invalid.`,
  email: ({ label }) => `Please enter a valid ${label || 'email'}.`,
  min: ({ label, error }) => `${label || 'This field'} must be ≥ ${error?.['min']}.`,
  max: ({ label, error }) => `${label || 'This field'} must be ≤ ${error?.['max']}.`
} as const;

export function resolveControlErrorMessage(
  ngControl: NgControl | null,
  label: string | undefined,
  errorMessage?: IFormControlErrorMessage,
  extraFactories: Readonly<Record<string, (ctx: IErrorContext) => string>> = {}
): string | null {
  const control = ngControl?.control ?? null;
  const errors = control?.errors ?? null;
  if (!errors) {
    return null;
  }

  const keys = Object.keys(errors);
  if (!keys.length) {
    return null;
  }

  const key = keys[0]!;
  const err = errors[key];
  const trimmedLabel = (label ?? '').trim();

  const ctx: IErrorContext = {
    label: trimmedLabel,
    error: err,
    control
  };

  const customTpl = errorMessage?.[key];
  if (customTpl) {
    return interpolate(customTpl, ctx);
  }

  const factories = { ...DEFAULT_ERROR_FACTORIES, ...extraFactories };
  const factory = factories[key];
  if (factory) {
    return factory(ctx);
  }

  return `${trimmedLabel || 'This field'} is invalid.`;
}

export function isControlRequired(ngControl: NgControl | null, errorMessage?: IFormControlErrorMessage): boolean {
  const control = ngControl?.control ?? null;
  const hasCustomRequired = !!errorMessage?.['required'];
  if (!control) {
    return hasCustomRequired;
  }

  let hasRequired = false;
  const controlWithHasValidator = control as AbstractControl & {
    hasValidator?: (validator: unknown) => boolean;
  };

  if (typeof controlWithHasValidator.hasValidator === 'function') {
    hasRequired = controlWithHasValidator.hasValidator(Validators.required);
  } else if (control.validator) {
    const res = control.validator({} as AbstractControl);
    hasRequired = !!res?.['required'];
  }

  return hasRequired || hasCustomRequired;
}

function interpolate(tpl: string, ctx: IErrorContext): string {
  const map: Record<string, unknown> = {
    label: ctx.label || 'This field',
    requiredLength: ctx.error?.['requiredLength'],
    actualLength: ctx.error?.['actualLength'],
    min: ctx.error?.['min'],
    max: ctx.error?.['max'],
    ...ctx.error
  };

  return tpl.replace(/\{(\w+)\}/g, (_match, key: string) => (map[key] != null ? String(map[key]) : `{${key}}`));
}
