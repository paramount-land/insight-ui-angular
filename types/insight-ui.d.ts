import * as _angular_core from '@angular/core';
import { OnDestroy, ElementRef, AfterViewChecked, TemplateRef, Type, EventEmitter, OnChanges, Injector, SimpleChanges, InjectionToken, AfterContentInit, QueryList, OnInit, PipeTransform } from '@angular/core';
import { ValidationErrors, AbstractControl, NgControl, ControlValueAccessor, FormBuilder, FormControl, FormGroup, FormGroupDirective } from '@angular/forms';
import { Observable } from 'rxjs';
import { Route } from '@angular/router';

declare class IAvatar {
    readonly src: _angular_core.InputSignal<string | null | undefined>;
    readonly alt: _angular_core.InputSignal<string | undefined>;
    readonly size: _angular_core.InputSignal<number | "3xs" | "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl">;
    readonly shape: _angular_core.InputSignal<"circle" | "square" | "rounded-square">;
    readonly fallbackSrc: _angular_core.InputSignal<string | null | undefined>;
    readonly className: _angular_core.InputSignal<string | undefined>;
    protected hasError: boolean;
    protected hasFallbackError: boolean;
    readonly baseClass = true;
    get attrShape(): string;
    get resolvedSizePx(): number;
    get hostClass(): string | undefined;
    readonly resolvedIconSize: _angular_core.Signal<"3xs" | "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl">;
    protected onImgError(): void;
    protected onFallbackError(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IAvatar, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IAvatar, "i-avatar", never, { "src": { "alias": "src"; "required": false; "isSignal": true; }; "alt": { "alias": "alt"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "shape": { "alias": "shape"; "required": false; "isSignal": true; }; "fallbackSrc": { "alias": "fallbackSrc"; "required": false; "isSignal": true; }; "className": { "alias": "className"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

type IFormControlErrorMessage = Partial<{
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
type IUISize = '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
type IUIVariant = 'primary' | 'info' | 'warning' | 'danger' | 'success' | 'outline';
interface IErrorContext {
    readonly label: string;
    readonly error: ValidationErrors | null;
    readonly control: AbstractControl | null;
}
declare function resolveControlErrorMessage(ngControl: NgControl | null, label: string | undefined, errorMessage?: IFormControlErrorMessage, extraFactories?: Readonly<Record<string, (ctx: IErrorContext) => string>>): string | null;
declare function isControlRequired(ngControl: NgControl | null, errorMessage?: IFormControlErrorMessage): boolean;

type IButtonType = 'button' | 'submit' | 'reset';
type IButtonSize = Extract<IUISize, '3xs' | '2xs' | 'xs' | 'sm' | 'md' | 'lg'>;
type IButtonVariant = Extract<IUIVariant, 'primary' | 'warning' | 'danger' | 'success' | 'outline'>;
declare class IButton {
    readonly disabled: _angular_core.InputSignalWithTransform<boolean, unknown>;
    readonly loading: _angular_core.InputSignalWithTransform<boolean, unknown>;
    readonly type: _angular_core.InputSignal<IButtonType>;
    readonly loadingText: _angular_core.InputSignal<string>;
    readonly variant: _angular_core.InputSignal<IButtonVariant>;
    readonly size: _angular_core.InputSignal<IButtonSize>;
    readonly icon: _angular_core.InputSignal<"add" | "angle-down" | "angle-up" | "arrow-down" | "arrow-up" | "back" | "bars" | "cancel" | "calendar" | "check" | "check-circle" | "code" | "delete" | "edit" | "ellipsis" | "exclamation" | "file-excel" | "file-pdf" | "folder-open" | "hashtag" | "info" | "layer-group" | "link" | "maximize" | "map-marker" | "next" | "prev" | "up" | "down" | "save" | "signature" | "sort-asc" | "sort-dsc" | "sync" | "tags" | "user" | "users" | "unlock" | "upload" | "view" | "x" | "x-circle" | (string & {}) | undefined>;
    readonly routerLink: _angular_core.InputSignal<string | any[] | undefined>;
    readonly queryParams: _angular_core.InputSignal<Record<string, any> | undefined>;
    readonly fragment: _angular_core.InputSignal<string | undefined>;
    readonly state: _angular_core.InputSignal<any>;
    readonly href: _angular_core.InputSignal<string | undefined>;
    readonly target: _angular_core.InputSignal<"_blank" | "_self" | "_parent" | "_top" | undefined>;
    readonly rel: _angular_core.InputSignal<string | undefined>;
    readonly onClick: _angular_core.OutputEmitterRef<MouseEvent>;
    protected readonly isDisabled: _angular_core.Signal<boolean>;
    protected readonly computedRel: _angular_core.Signal<string | null>;
    protected readonly mode: _angular_core.Signal<"button" | "router" | "anchor">;
    handleClick(event: MouseEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IButton, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IButton, "i-button", never, { "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "loading": { "alias": "loading"; "required": false; "isSignal": true; }; "type": { "alias": "type"; "required": false; "isSignal": true; }; "loadingText": { "alias": "loadingText"; "required": false; "isSignal": true; }; "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "icon": { "alias": "icon"; "required": false; "isSignal": true; }; "routerLink": { "alias": "routerLink"; "required": false; "isSignal": true; }; "queryParams": { "alias": "queryParams"; "required": false; "isSignal": true; }; "fragment": { "alias": "fragment"; "required": false; "isSignal": true; }; "state": { "alias": "state"; "required": false; "isSignal": true; }; "href": { "alias": "href"; "required": false; "isSignal": true; }; "target": { "alias": "target"; "required": false; "isSignal": true; }; "rel": { "alias": "rel"; "required": false; "isSignal": true; }; }, { "onClick": "onClick"; }, never, ["*"], true, never>;
}

type RouterLinkInput = string | any[] | undefined;
declare class ICard {
    readonly href: _angular_core.InputSignal<string | null | undefined>;
    readonly routerLink: _angular_core.InputSignal<RouterLinkInput>;
    readonly queryParams: _angular_core.InputSignal<Record<string, any> | null | undefined>;
    readonly fragment: _angular_core.InputSignal<string | undefined>;
    readonly replaceUrl: _angular_core.InputSignal<boolean>;
    readonly skipLocationChange: _angular_core.InputSignal<boolean>;
    readonly state: _angular_core.InputSignal<Record<string, any> | undefined>;
    readonly target: _angular_core.InputSignal<string | undefined>;
    readonly rel: _angular_core.InputSignal<string | null | undefined>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly onClick: _angular_core.OutputEmitterRef<MouseEvent>;
    protected readonly useRouterLink: _angular_core.Signal<boolean>;
    constructor();
    protected readonly relAttr: _angular_core.Signal<string | null>;
    protected readonly hrefAttr: _angular_core.Signal<string | null>;
    handleClick(ev: MouseEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ICard, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ICard, "i-card", never, { "href": { "alias": "href"; "required": false; "isSignal": true; }; "routerLink": { "alias": "routerLink"; "required": false; "isSignal": true; }; "queryParams": { "alias": "queryParams"; "required": false; "isSignal": true; }; "fragment": { "alias": "fragment"; "required": false; "isSignal": true; }; "replaceUrl": { "alias": "replaceUrl"; "required": false; "isSignal": true; }; "skipLocationChange": { "alias": "skipLocationChange"; "required": false; "isSignal": true; }; "state": { "alias": "state"; "required": false; "isSignal": true; }; "target": { "alias": "target"; "required": false; "isSignal": true; }; "rel": { "alias": "rel"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; }, { "onClick": "onClick"; }, never, ["*"], true, never>;
}
declare class ICardImage {
    readonly src: _angular_core.InputSignal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ICardImage, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ICardImage, "i-card-image", never, { "src": { "alias": "src"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class ICardBody {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ICardBody, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ICardBody, "i-card-body", never, {}, {}, never, ["*"], true, never>;
}
declare class ICardFooter {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ICardFooter, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ICardFooter, "i-card-footer", never, {}, {}, never, ["*"], true, never>;
}
declare class ICardModule {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ICardModule, never>;
    static ɵmod: _angular_core.ɵɵNgModuleDeclaration<ICardModule, never, [typeof ICard, typeof ICardBody, typeof ICardFooter, typeof ICardImage], [typeof ICard, typeof ICardBody, typeof ICardFooter, typeof ICardImage]>;
    static ɵinj: _angular_core.ɵɵInjectorDeclaration<ICardModule>;
}

type ICodeHighlighter = 'auto' | 'hljs' | 'none';
declare class ICodeViewer {
    private readonly cdr;
    private readonly http;
    private readonly projectedTpl;
    readonly language: _angular_core.InputSignal<string | null | undefined>;
    readonly file: _angular_core.InputSignal<string | null | undefined>;
    readonly code: _angular_core.InputSignal<string | null | undefined>;
    readonly wrap: _angular_core.InputSignalWithTransform<boolean, any>;
    readonly compact: _angular_core.InputSignalWithTransform<boolean, any>;
    readonly lineNumbers: _angular_core.InputSignalWithTransform<boolean, any>;
    /** overlay controls */
    readonly overlay: _angular_core.InputSignalWithTransform<boolean, any>;
    readonly showFileType: _angular_core.InputSignalWithTransform<boolean, any>;
    readonly copy: _angular_core.InputSignalWithTransform<boolean, any>;
    readonly scroll: _angular_core.InputSignalWithTransform<boolean, any>;
    readonly height: _angular_core.InputSignal<any>;
    readonly highlighter: _angular_core.InputSignal<ICodeHighlighter>;
    readonly onFileLoaded: _angular_core.OutputEmitterRef<{
        file: string;
        language: string;
    }>;
    private readonly _internalCode;
    private readonly _fileLanguage;
    protected readonly loading: _angular_core.WritableSignal<boolean>;
    protected readonly error: _angular_core.WritableSignal<string>;
    protected readonly renderedHtml: _angular_core.WritableSignal<string>;
    protected readonly copied: _angular_core.WritableSignal<boolean>;
    protected readonly lineNumberList: _angular_core.WritableSignal<number[]>;
    private requestSeq;
    private hljsPromise;
    private hljs;
    protected readonly heightPx: _angular_core.Signal<number | null>;
    protected readonly scrollEffective: _angular_core.Signal<boolean>;
    protected readonly showOverlay: _angular_core.Signal<boolean>;
    protected readonly effectiveLanguage: _angular_core.Signal<string>;
    protected readonly fileTypeLabel: _angular_core.Signal<string>;
    constructor();
    private recompute;
    private countLines;
    private readProjectedContent;
    private shouldUseHljs;
    private renderToHtmlSync;
    private maybeHighlightAsync;
    private highlightWithHljs;
    private loadHljsIfNeeded;
    private loadFile;
    onCopy(): Promise<void>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ICodeViewer, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ICodeViewer, "i-code-viewer", never, { "language": { "alias": "language"; "required": false; "isSignal": true; }; "file": { "alias": "file"; "required": false; "isSignal": true; }; "code": { "alias": "code"; "required": false; "isSignal": true; }; "wrap": { "alias": "wrap"; "required": false; "isSignal": true; }; "compact": { "alias": "compact"; "required": false; "isSignal": true; }; "lineNumbers": { "alias": "lineNumbers"; "required": false; "isSignal": true; }; "overlay": { "alias": "overlay"; "required": false; "isSignal": true; }; "showFileType": { "alias": "showFileType"; "required": false; "isSignal": true; }; "copy": { "alias": "copy"; "required": false; "isSignal": true; }; "scroll": { "alias": "scroll"; "required": false; "isSignal": true; }; "height": { "alias": "height"; "required": false; "isSignal": true; }; "highlighter": { "alias": "highlighter"; "required": false; "isSignal": true; }; }, { "onFileLoaded": "onFileLoaded"; }, never, ["*"], true, never>;
}
declare class ICodeViewerModule {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ICodeViewerModule, never>;
    static ɵmod: _angular_core.ɵɵNgModuleDeclaration<ICodeViewerModule, never, [typeof ICodeViewer], [typeof ICodeViewer]>;
    static ɵinj: _angular_core.ɵɵInjectorDeclaration<ICodeViewerModule>;
}

type IInputAddonKind = 'icon' | 'text' | 'button' | 'link' | 'loading';
type IInputAddonType = {
    type: IInputAddonKind;
};
type IInputAddonLoading = {
    type: 'loading';
    visible?: boolean;
} & IInputAddonType;
type IInputAddonIcon = {
    type: 'icon';
    icon: string;
    visible?: boolean;
} & IInputAddonType;
type IInputAddonText = {
    type: 'text';
    text: string;
    visible?: boolean;
} & IInputAddonType;
type IInputAddonButton = {
    type: 'button';
    icon: string;
    onClick?: () => void;
    visible?: boolean;
    variant?: IButtonVariant;
} & IInputAddonType;
type IInputAddonLink = {
    type: 'link';
    icon: string;
    href?: string;
    visible?: boolean;
    variant?: IButtonVariant;
} & IInputAddonType;
type IInputAddons = IInputAddonLoading | IInputAddonIcon | IInputAddonText | IInputAddonButton | IInputAddonLink;
declare class IInputAddon {
    addon: _angular_core.InputSignal<IInputAddons | undefined>;
    addonKind: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IInputAddon, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IInputAddon, "i-input-addon", never, { "addon": { "alias": "addon"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}
type IInputMaskType = 'date' | 'integer' | 'number' | 'currency' | 'time' | 'lowercase' | 'uppercase';
type IInputMask = {
    type: IInputMaskType;
    format?: string;
};
declare class IInputMaskDirective {
    mask: _angular_core.InputSignal<IInputMask | undefined>;
    autoDefault: _angular_core.InputSignal<boolean>;
    private _defaultApplied;
    private elRef;
    constructor();
    private get nativeInput();
    private get hasMask();
    private safeSetSelectionRange;
    private dispatchInputEvent;
    private computeDefaultForMask;
    private applyInitialDefaultIfNeeded;
    private isControlKey;
    private daysInMonth;
    private splitDateFormat;
    private getDateSegments;
    private formatDateFromParts;
    private normalizeDateValue;
    private applyDateMaskDigitsOnly;
    private applyDateMask;
    private adjustDateSegmentByArrow;
    private splitTimeFormat;
    private getTimeSegments;
    private formatTimeFromParts;
    private normalizeTimeValue;
    private applyTimeMaskDigitsOnly;
    private applyTimeMask;
    private adjustTimeSegmentByArrow;
    private applyNumericMask;
    private applyTextCaseMask;
    private countDigitsBeforePos;
    private caretPosAfterDigits;
    private clamp;
    private clampMonth2;
    private clampDay2;
    private handleDateDigitKey;
    private handleTimeDigitKey;
    private normalizePastedDate;
    private normalizePastedTime;
    onInput(): void;
    onBlur(): void;
    onFocus(): void;
    onKeydown(event: KeyboardEvent): void;
    onPaste(event: ClipboardEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IInputMaskDirective, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<IInputMaskDirective, "[iInputMask]", never, { "mask": { "alias": "iInputMask"; "required": false; "isSignal": true; }; "autoDefault": { "alias": "autoDefault"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class IInput implements ControlValueAccessor {
    type: _angular_core.InputSignal<string>;
    placeholder: _angular_core.InputSignal<string>;
    autocomplete: _angular_core.InputSignal<string | undefined>;
    readonly: _angular_core.InputSignal<boolean>;
    invalid: _angular_core.InputSignal<boolean>;
    mask: _angular_core.InputSignal<IInputMask | undefined>;
    autoDefault: _angular_core.InputSignal<boolean>;
    prepend: _angular_core.InputSignal<IInputAddons | IInputAddons[] | undefined>;
    append: _angular_core.InputSignal<IInputAddons | IInputAddons[] | undefined>;
    disabled: _angular_core.InputSignal<boolean>;
    value: _angular_core.InputSignal<string | null>;
    inputRef: _angular_core.Signal<ElementRef<HTMLInputElement>>;
    private _internalValue;
    private _cvaDisabled;
    effectiveValue: _angular_core.Signal<string | null>;
    isDisabled: _angular_core.Signal<boolean>;
    private onChange;
    private onTouched;
    prepends: _angular_core.Signal<IInputAddons[]>;
    appends: _angular_core.Signal<IInputAddons[]>;
    writeValue(value: any): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleInput(event: Event): void;
    handleBlur(): void;
    handleHostClick(event: MouseEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IInput, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IInput, "i-input", never, { "type": { "alias": "type"; "required": false; "isSignal": true; }; "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "autocomplete": { "alias": "autocomplete"; "required": false; "isSignal": true; }; "readonly": { "alias": "readonly"; "required": false; "isSignal": true; }; "invalid": { "alias": "invalid"; "required": false; "isSignal": true; }; "mask": { "alias": "mask"; "required": false; "isSignal": true; }; "autoDefault": { "alias": "autoDefault"; "required": false; "isSignal": true; }; "prepend": { "alias": "prepend"; "required": false; "isSignal": true; }; "append": { "alias": "append"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class IFCInput implements ControlValueAccessor, OnDestroy {
    innerInput: _angular_core.Signal<IInput>;
    private readonly ngControl;
    private readonly formDir;
    private submitSub?;
    private statusSub?;
    label: _angular_core.InputSignal<string>;
    placeholder: _angular_core.InputSignal<string>;
    autocomplete: _angular_core.InputSignal<string | undefined>;
    readonly: _angular_core.InputSignal<boolean>;
    type: _angular_core.InputSignal<string>;
    mask: _angular_core.InputSignal<IInputMask | undefined>;
    autoDefault: _angular_core.InputSignal<boolean>;
    prepend: _angular_core.InputSignal<IInputAddons | IInputAddons[] | undefined>;
    append: _angular_core.InputSignal<IInputAddons | IInputAddons[] | undefined>;
    errorMessage: _angular_core.InputSignal<IFormControlErrorMessage | undefined>;
    private _value;
    private _cvaDisabled;
    private _formVersion;
    value: _angular_core.Signal<string | null>;
    isDisabled: _angular_core.Signal<boolean>;
    private onChange;
    private onTouched;
    constructor();
    ngOnDestroy(): void;
    writeValue(v: any): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleInnerInput(event: Event): void;
    handleInnerBlur(): void;
    focusInnerInput(): void;
    controlInvalid: _angular_core.Signal<boolean>;
    required: _angular_core.Signal<boolean>;
    resolvedErrorText: _angular_core.Signal<string | null>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IFCInput, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IFCInput, "i-fc-input", never, { "label": { "alias": "label"; "required": false; "isSignal": true; }; "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "autocomplete": { "alias": "autocomplete"; "required": false; "isSignal": true; }; "readonly": { "alias": "readonly"; "required": false; "isSignal": true; }; "type": { "alias": "type"; "required": false; "isSignal": true; }; "mask": { "alias": "mask"; "required": false; "isSignal": true; }; "autoDefault": { "alias": "autoDefault"; "required": false; "isSignal": true; }; "prepend": { "alias": "prepend"; "required": false; "isSignal": true; }; "append": { "alias": "append"; "required": false; "isSignal": true; }; "errorMessage": { "alias": "errorMessage"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
declare class IInputModule {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IInputModule, never>;
    static ɵmod: _angular_core.ɵɵNgModuleDeclaration<IInputModule, never, [typeof IInput, typeof IFCInput, typeof IInputAddon, typeof IInputMaskDirective], [typeof IInput, typeof IFCInput, typeof IInputAddon, typeof IInputMaskDirective]>;
    static ɵinj: _angular_core.ɵɵInjectorDeclaration<IInputModule>;
}

type ISelectOptionContext<T> = {
    $implicit: T;
    row: T;
};
declare class ISelectOptionDefDirective<T = any> {
    template: TemplateRef<ISelectOptionContext<T>>;
    iSelectOption: _angular_core.InputSignal<any>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISelectOptionDefDirective<any>, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<ISelectOptionDefDirective<any>, "[iSelectOption]", never, { "iSelectOption": { "alias": "iSelectOption"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
type ISelectChange<T = any> = {
    value: T | null;
    label: string;
};
type ISelectPanelPosition = 'top' | 'bottom' | 'left' | 'right' | 'top left' | 'top right' | 'bottom left' | 'bottom right';
declare class ISelect<T = any> implements ControlValueAccessor, AfterViewChecked, OnDestroy {
    placeholder: _angular_core.InputSignal<string>;
    disabled: _angular_core.InputSignal<boolean>;
    invalid: _angular_core.InputSignal<boolean>;
    filterDelay: _angular_core.InputSignal<number>;
    panelPosition: _angular_core.InputSignal<ISelectPanelPosition>;
    portalToBody: _angular_core.InputSignal<boolean>;
    panelOffset: _angular_core.InputSignal<number>;
    matchTriggerWidth: _angular_core.InputSignal<boolean>;
    readonly _optionsSignal: _angular_core.InputSignal<T[] | null>;
    readonly _options$Signal: _angular_core.InputSignal<Observable<T[]> | null>;
    private _displayWith;
    private _displayWithExplicit;
    displayWith: _angular_core.InputSignal<string | ((row: T | null) => string) | undefined>;
    filterPredicate: _angular_core.InputSignal<(row: T, term: string) => boolean>;
    readonly onChanged: _angular_core.OutputEmitterRef<ISelectChange<T>>;
    readonly onOptionSelected: _angular_core.OutputEmitterRef<ISelectChange<T>>;
    optionDef: _angular_core.Signal<ISelectOptionDefDirective<any> | undefined>;
    panelRef: _angular_core.Signal<ElementRef<HTMLElement> | undefined>;
    private _rawOptions;
    filteredOptions: T[];
    private _modelValue;
    private pendingModelValue;
    private _displayText;
    get displayText(): string;
    private _filterText;
    get filterText(): string;
    isOpen: boolean;
    highlightIndex: number;
    isLoading: boolean;
    private optionsSub?;
    private filterInput$;
    private filterInputSub?;
    onChange: (value: any) => void;
    onTouched: () => void;
    get panelPositionClass(): string;
    private readonly hostEl;
    private readonly cdr;
    private readonly zone;
    private panelPortaled;
    private panelOriginalParent;
    private panelOriginalNextSibling;
    private repositionRaf;
    private listeningGlobal;
    constructor();
    ngAfterViewChecked(): void;
    ngOnDestroy(): void;
    private cleanupOptionsSub;
    writeValue(value: T | null): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(_isDisabled: boolean): void;
    private syncModelToView;
    private applyFilter;
    get hasOptions(): boolean;
    get hasNoResults(): boolean;
    resolveDisplayText(row: T | null): string;
    private handleInputText;
    private moveHighlight;
    toggleDropdown(event?: MouseEvent): void;
    private openDropdown;
    private closeDropdown;
    selectRow(row: T, event?: MouseEvent): void;
    isRowSelected(row: T): boolean;
    private scrollHighlightedIntoView;
    focus(): void;
    handleKeydown(event: KeyboardEvent): void;
    onHostInput(event: Event): void;
    onDocumentClick(event: MouseEvent): void;
    get appendAddon(): IInputAddonButton | IInputAddonLoading;
    get hasOptionsList(): boolean;
    setActiveIndex(idx: number): void;
    private getPanelElement;
    private getAnchorRect;
    private ensurePanelPortaled;
    private restorePanelIfNeeded;
    private scheduleReposition;
    private revealPanel;
    private clearPanelRuntimeStyles;
    private repositionPanelNow;
    private ensureGlobalListeners;
    private removeGlobalListeners;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISelect<any>, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISelect<any>, "i-select", never, { "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "invalid": { "alias": "invalid"; "required": false; "isSignal": true; }; "filterDelay": { "alias": "filterDelay"; "required": false; "isSignal": true; }; "panelPosition": { "alias": "panelPosition"; "required": false; "isSignal": true; }; "portalToBody": { "alias": "portalToBody"; "required": false; "isSignal": true; }; "panelOffset": { "alias": "panelOffset"; "required": false; "isSignal": true; }; "matchTriggerWidth": { "alias": "matchTriggerWidth"; "required": false; "isSignal": true; }; "_optionsSignal": { "alias": "options"; "required": false; "isSignal": true; }; "_options$Signal": { "alias": "options$"; "required": false; "isSignal": true; }; "displayWith": { "alias": "displayWith"; "required": false; "isSignal": true; }; "filterPredicate": { "alias": "filterPredicate"; "required": false; "isSignal": true; }; }, { "onChanged": "onChanged"; "onOptionSelected": "onOptionSelected"; }, ["optionDef"], never, true, never>;
}
declare class IFCSelect<T = any> implements ControlValueAccessor, OnDestroy {
    innerSelect: _angular_core.Signal<ISelect<T>>;
    label: _angular_core.InputSignal<string>;
    placeholder: _angular_core.InputSignal<string>;
    options: _angular_core.InputSignal<T[] | null>;
    options$: _angular_core.InputSignal<Observable<T[]> | null>;
    displayWith: _angular_core.InputSignal<string | ((row: T | null) => string) | undefined>;
    filterDelay: _angular_core.InputSignal<number>;
    filterPredicate: _angular_core.InputSignal<(row: T, term: string) => boolean>;
    panelPosition: _angular_core.InputSignal<ISelectPanelPosition>;
    panelOffset: _angular_core.InputSignal<number>;
    portalToBody: _angular_core.InputSignal<boolean>;
    matchTriggerWidth: _angular_core.InputSignal<boolean>;
    errorMessage: _angular_core.InputSignal<IFormControlErrorMessage | undefined>;
    get value(): T | null;
    set value(v: T | null);
    readonly onChanged: _angular_core.OutputEmitterRef<ISelectChange<T>>;
    readonly onOptionSelected: _angular_core.OutputEmitterRef<ISelectChange<T>>;
    private _value;
    isDisabled: boolean;
    private onChange;
    private onTouched;
    readonly ngControl: NgControl | null;
    private readonly formDir;
    private readonly cdr;
    private submitSub?;
    controlInvalid: _angular_core.Signal<boolean>;
    required: _angular_core.Signal<boolean>;
    resolvedErrorText: _angular_core.Signal<string | null>;
    constructor();
    ngOnDestroy(): void;
    writeValue(v: T | null): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleSelectChange(change: ISelectChange<T>): void;
    focusInnerSelect(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IFCSelect<any>, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IFCSelect<any>, "i-fc-select", never, { "label": { "alias": "label"; "required": false; "isSignal": true; }; "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "options": { "alias": "options"; "required": false; "isSignal": true; }; "options$": { "alias": "options$"; "required": false; "isSignal": true; }; "displayWith": { "alias": "displayWith"; "required": false; "isSignal": true; }; "filterDelay": { "alias": "filterDelay"; "required": false; "isSignal": true; }; "filterPredicate": { "alias": "filterPredicate"; "required": false; "isSignal": true; }; "panelPosition": { "alias": "panelPosition"; "required": false; "isSignal": true; }; "panelOffset": { "alias": "panelOffset"; "required": false; "isSignal": true; }; "portalToBody": { "alias": "portalToBody"; "required": false; "isSignal": true; }; "matchTriggerWidth": { "alias": "matchTriggerWidth"; "required": false; "isSignal": true; }; "errorMessage": { "alias": "errorMessage"; "required": false; "isSignal": true; }; }, { "onChanged": "onChanged"; "onOptionSelected": "onOptionSelected"; }, never, ["*"], true, never>;
}

type IDatepickerDay = {
    date: Date;
    inCurrentMonth: boolean;
    isToday: boolean;
    isSelected: boolean;
};
type IMonthOption = {
    value: number;
    label: string;
};
type IDatepickerPanelPosition = 'top' | 'bottom' | 'left' | 'right' | 'top left' | 'top right' | 'bottom left' | 'bottom right';
declare class IDatepicker implements ControlValueAccessor, OnDestroy {
    private readonly hostEl;
    private readonly cdr;
    private readonly zone;
    private readonly renderer;
    readonly placeholder: _angular_core.InputSignal<string>;
    readonly disabled: _angular_core.InputSignal<boolean>;
    readonly invalid: _angular_core.InputSignal<boolean>;
    readonly format: _angular_core.InputSignal<string>;
    readonly panelPosition: _angular_core.InputSignal<IDatepickerPanelPosition>;
    readonly minYear: _angular_core.InputSignalWithTransform<number | null, string | number | null | undefined>;
    readonly maxYear: _angular_core.InputSignalWithTransform<number | null, string | number | null | undefined>;
    readonly minYearRange: _angular_core.InputSignalWithTransform<number | null, string | number | null | undefined>;
    readonly maxYearRange: _angular_core.InputSignalWithTransform<number | null, string | number | null | undefined>;
    readonly portalToBody: _angular_core.InputSignal<boolean>;
    readonly matchTriggerWidth: _angular_core.InputSignal<boolean>;
    readonly panelOffset: _angular_core.InputSignal<number>;
    readonly value: _angular_core.InputSignal<string | Date | null>;
    readonly onChanged: _angular_core.OutputEmitterRef<Date | null>;
    private readonly panelRef;
    private readonly portalHomeRef;
    private readonly monthSelectRef;
    private readonly yearSelectRef;
    private _modelValue;
    private _displayText;
    get displayText(): string;
    private onChange;
    private onTouched;
    isOpen: boolean;
    viewYear: number;
    viewMonth: number;
    weeks: IDatepickerDay[][];
    readonly months: IMonthOption[];
    readonly weekdays: string[];
    private _years;
    get years(): number[];
    get monthSelected(): IMonthOption | null;
    readonly panelPositionClass: _angular_core.Signal<string>;
    private panelPortaled;
    private originalParent;
    private originalNextSibling;
    private repositionRaf;
    private listeningGlobal;
    constructor();
    ngOnDestroy(): void;
    writeValue(value: Date | string | null): void;
    registerOnChange(fn: (value: Date | null) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(_isDisabled: boolean): void;
    get appendAddon(): IInputAddonButton;
    private getPanelEl;
    private getInnerInput;
    private getAnchorRect;
    private syncFromInnerInputSafely;
    private handleInput;
    private handleBlur;
    toggleOpen(): void;
    private openPanel;
    private closePanel;
    private ensurePanelPortaled;
    private restorePanelIfNeeded;
    private scheduleReposition;
    private repositionPanelNow;
    private ensureGlobalListeners;
    private removeGlobalListeners;
    prevMonth(): void;
    nextMonth(): void;
    onMonthChange(change: ISelectChange<any>): void;
    onYearChange(change: ISelectChange<number>): void;
    selectDay(day: IDatepickerDay): void;
    private initViewFromModel;
    private updateView;
    private ensureYearRange;
    private coerceYear;
    private getNormalizedYearBounds;
    private clampYear;
    private refreshYearRange;
    private buildCalendar;
    private startOfDay;
    private isSameDate;
    private parseInputDate;
    private formatDate;
    onHostInput(event: Event): void;
    onHostFocusOut(): void;
    onDocumentClick(event: MouseEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IDatepicker, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IDatepicker, "i-datepicker", never, { "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "invalid": { "alias": "invalid"; "required": false; "isSignal": true; }; "format": { "alias": "format"; "required": false; "isSignal": true; }; "panelPosition": { "alias": "panelPosition"; "required": false; "isSignal": true; }; "minYear": { "alias": "minYear"; "required": false; "isSignal": true; }; "maxYear": { "alias": "maxYear"; "required": false; "isSignal": true; }; "minYearRange": { "alias": "minYearRange"; "required": false; "isSignal": true; }; "maxYearRange": { "alias": "maxYearRange"; "required": false; "isSignal": true; }; "portalToBody": { "alias": "portalToBody"; "required": false; "isSignal": true; }; "matchTriggerWidth": { "alias": "matchTriggerWidth"; "required": false; "isSignal": true; }; "panelOffset": { "alias": "panelOffset"; "required": false; "isSignal": true; }; "value": { "alias": "value"; "required": false; "isSignal": true; }; }, { "onChanged": "onChanged"; }, never, never, true, never>;
}
declare class IFCDatepicker implements ControlValueAccessor, OnDestroy {
    readonly innerDatepicker: _angular_core.Signal<IDatepicker>;
    readonly label: _angular_core.InputSignal<string>;
    readonly placeholder: _angular_core.InputSignal<string>;
    readonly format: _angular_core.InputSignal<string>;
    readonly panelPosition: _angular_core.InputSignal<IDatepickerPanelPosition>;
    readonly minYear: _angular_core.InputSignal<string | number | null>;
    readonly maxYear: _angular_core.InputSignal<string | number | null>;
    readonly minYearRange: _angular_core.InputSignal<string | number | null>;
    readonly maxYearRange: _angular_core.InputSignal<string | number | null>;
    readonly errorMessage: _angular_core.InputSignal<IFormControlErrorMessage | undefined>;
    get value(): Date | null;
    set value(v: Date | null);
    private _value;
    forwardedValue: Date | null;
    isDisabled: boolean;
    private onChange;
    private onTouched;
    readonly ngControl: NgControl | null;
    private readonly formDir;
    private readonly cdr;
    private readonly hostEl;
    private submitSub?;
    private lastEmittedKey;
    private pendingExternal;
    constructor();
    ngOnDestroy(): void;
    writeValue(v: any): void;
    registerOnChange(fn: any): void;
    registerOnTouched(fn: any): void;
    setDisabledState(isDisabled: boolean): void;
    handleDateChange(date: Date | null): void;
    private applyExternalValue;
    private tryFlushPendingExternal;
    set _smartFocusHook(_: any);
    private isInnerInputFocused;
    private dateKey;
    focusInnerDatepicker(): void;
    onInnerFocusOut(): void;
    readonly controlInvalid: _angular_core.Signal<boolean>;
    readonly required: _angular_core.Signal<boolean>;
    readonly resolvedErrorText: _angular_core.Signal<string | null>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IFCDatepicker, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IFCDatepicker, "i-fc-datepicker", never, { "label": { "alias": "label"; "required": false; "isSignal": true; }; "placeholder": { "alias": "placeholder"; "required": false; "isSignal": true; }; "format": { "alias": "format"; "required": false; "isSignal": true; }; "panelPosition": { "alias": "panelPosition"; "required": false; "isSignal": true; }; "minYear": { "alias": "minYear"; "required": false; "isSignal": true; }; "maxYear": { "alias": "maxYear"; "required": false; "isSignal": true; }; "minYearRange": { "alias": "minYearRange"; "required": false; "isSignal": true; }; "maxYearRange": { "alias": "maxYearRange"; "required": false; "isSignal": true; }; "errorMessage": { "alias": "errorMessage"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare const I_ICON_NAMES: {
    readonly add: "fa-solid fa-plus";
    readonly 'angle-down': "fa-solid fa-angle-down";
    readonly 'angle-up': "fa-solid fa-angle-up";
    readonly 'arrow-down': "fa-solid fa-arrow-down";
    readonly 'arrow-up': "fa-solid fa-arrow-up";
    readonly back: "fa-solid fa-chevron-left";
    readonly bars: "fa-solid fa-bars";
    readonly cancel: "fa-solid fa-xmark";
    readonly calendar: "fa-solid fa-calendar-days";
    readonly check: "fa-solid fa-check";
    readonly 'check-circle': "fa-solid fa-circle-check";
    readonly code: "fa-solid fa-code";
    readonly delete: "fa-solid fa-trash";
    readonly edit: "fa-solid fa-pen";
    readonly ellipsis: "fa-solid fa-ellipsis";
    readonly exclamation: "fa-solid fa-circle-exclamation";
    readonly 'file-excel': "fa-solid fa-file-excel";
    readonly 'file-pdf': "fa-solid fa-file-pdf";
    readonly 'folder-open': "fa-solid fa-folder-open";
    readonly hashtag: "fa-solid fa-hashtag";
    readonly info: "fa-solid fa-circle-info";
    readonly 'layer-group': "fa-solid fa-layer-group";
    readonly link: "fa-solid fa-arrow-up-right-from-square";
    readonly maximize: "fa-solid fa-window-maximize";
    readonly 'map-marker': "fa-solid fa-location-dot";
    readonly next: "fa-solid fa-chevron-right";
    readonly prev: "fa-solid fa-chevron-left";
    readonly up: "fa-solid fa-angle-up";
    readonly down: "fa-solid fa-angle-down";
    readonly save: "fa-solid fa-floppy-disk";
    readonly signature: "fa-solid fa-file-signature";
    readonly 'sort-asc': "fa-solid fa-arrow-down-a-z";
    readonly 'sort-dsc': "fa-solid fa-arrow-down-z-a";
    readonly sync: "fa-solid fa-arrows-rotate";
    readonly tags: "fa-solid fa-tags";
    readonly user: "fa-solid fa-user";
    readonly users: "fa-solid fa-users";
    readonly unlock: "fa-solid fa-unlock";
    readonly upload: "fa-solid fa-cloud-arrow-up";
    readonly view: "fa-solid fa-eye";
    readonly x: "fa-solid fa-xmark";
    readonly 'x-circle': "fa-solid fa-circle-xmark";
};
declare const I_ICON_SIZES: {
    readonly '3xs': "i-icon-3xs";
    readonly '2xs': "i-icon-2xs";
    readonly xs: "i-icon-xs";
    readonly sm: "i-icon-sm";
    readonly md: "i-icon-md";
    readonly lg: "i-icon-lg";
    readonly xl: "i-icon-xl";
    readonly '2xl': "i-icon-2xl";
    readonly '3xl': "i-icon-3xl";
    readonly '4xl': "i-icon-4xl";
};
type IIconName = keyof typeof I_ICON_NAMES;
type IIconSize = keyof typeof I_ICON_SIZES;
declare class IIcon {
    readonly icon: _angular_core.InputSignal<string>;
    readonly size: _angular_core.InputSignal<"3xs" | "2xs" | "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "3xl" | "4xl">;
    protected readonly iconSize: _angular_core.Signal<"i-icon-3xs" | "i-icon-2xs" | "i-icon-xs" | "i-icon-sm" | "i-icon-md" | "i-icon-lg" | "i-icon-xl" | "i-icon-2xl" | "i-icon-3xl" | "i-icon-4xl">;
    protected readonly iconClass: _angular_core.Signal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IIcon, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IIcon, "i-icon", never, { "icon": { "alias": "icon"; "required": true; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

type IDialogConfig<TData = any> = {
    id?: string;
    data?: TData;
    width?: string;
    height?: string;
    disableClose?: boolean;
    backdropClose?: boolean;
};
declare const I_DIALOG_DATA: InjectionToken<any>;
declare class IDialogRef<TResult = any> {
    private readonly _afterClosed$;
    close(result?: any): void;
    afterClosed(): Observable<TResult | undefined>;
}
type IDialogInstance<TData = any, TResult = any> = {
    id: string;
    component: Type<any>;
    config: Required<IDialogConfig<TData>>;
    ref: IDialogRef<TResult>;
};
declare class IDialogService {
    private readonly _dialogs$;
    dialogs$: Observable<IDialogInstance<any, any>[]>;
    open<TComponent, TData = any, TResult = any>(component: Type<TComponent>, config?: IDialogConfig<TData>): IDialogRef<TResult>;
    closeById(id: string, result?: any): void;
    closeAll(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IDialogService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<IDialogService>;
}
declare class IDialogContainer implements OnChanges {
    instance: IDialogInstance;
    isTopMost: boolean;
    private rootInjector;
    dialogInjector: Injector;
    ngOnChanges(changes: SimpleChanges): void;
    get panelStyles(): {
        [key: string]: string | undefined;
    };
    onEscKey(): void;
    onBackdropClick(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IDialogContainer, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IDialogContainer, "i-dialog-container", never, { "instance": { "alias": "instance"; "required": true; }; "isTopMost": { "alias": "isTopMost"; "required": false; }; }, {}, never, never, true, never>;
}
declare class IDialogOutlet {
    private dialogService;
    dialogs$: Observable<IDialogInstance<any, any>[]>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IDialogOutlet, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IDialogOutlet, "i-dialog-outlet", never, {}, {}, never, never, true, never>;
}
declare class IDialogCloseDirective {
    result: any;
    private dialogRef;
    onClick(event: MouseEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IDialogCloseDirective, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<IDialogCloseDirective, "[i-dialog-close], [iDialogClose]", never, { "result": { "alias": "iDialogClose"; "required": false; }; }, {}, never, never, true, never>;
}
type IDialogActionTypes = {
    type: 'cancel' | 'save' | 'ok' | 'confirm' | 'custom';
};
type IDialogActionType = IDialogActionTypes['type'];
type IDialogActionCancel = {
    type: 'cancel';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionSave = {
    type: 'save';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionOK = {
    type: 'ok';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionConfirm = {
    type: 'confirm';
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionCustom = {
    type: 'custom';
    label: string;
    variant?: IButtonVariant;
    icon?: IIconName | string;
    disabled?: boolean;
    loading?: boolean;
    buttonType?: IButtonType;
    className?: string;
};
type IDialogActionObject = IDialogActionCancel | IDialogActionSave | IDialogActionOK | IDialogActionConfirm | IDialogActionCustom;
type IDialogAction = IDialogActionType | IDialogActionObject;
declare class IDialog {
    title: string | undefined;
    actions: IDialogAction[];
    readonly onOk: EventEmitter<any>;
    readonly onConfirm: EventEmitter<any>;
    readonly onSave: EventEmitter<any>;
    readonly onCustomAction: EventEmitter<IDialogActionObject>;
    get normalizedActions(): IDialogActionObject[];
    get saveAction(): IDialogActionSave | undefined;
    get okAction(): IDialogActionOK | undefined;
    get confirmAction(): IDialogActionConfirm | undefined;
    get customActions(): IDialogActionCustom[];
    get cancelAction(): IDialogActionCancel | undefined;
    onConfirmClick(): void;
    onOkClick(): void;
    onSaveClick(): void;
    onCustomActionClick(a: IDialogActionCustom): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IDialog, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IDialog, "i-dialog", never, { "title": { "alias": "title"; "required": false; }; "actions": { "alias": "actions"; "required": false; }; }, { "onOk": "onOk"; "onConfirm": "onConfirm"; "onSave": "onSave"; "onCustomAction": "onCustomAction"; }, never, ["*"], true, never>;
}
type IAlertData = {
    title: string;
    description: string;
    type: 'information' | 'success' | 'warning' | 'danger';
};
declare class IAlert {
    data: IAlertData;
    dialog: IDialogRef<IAlert>;
    get alertClass(): string;
    submit(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IAlert, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IAlert, "i-alert", never, {}, {}, never, never, true, never>;
}
declare class IAlertService {
    dialog: IDialogService;
    show({ title, description, type }: IAlertData): Observable<boolean>;
    information(title: string, description: string): Observable<boolean>;
    success(title: string, description: string): Observable<boolean>;
    warning(title: string, description: string): Observable<boolean>;
    danger(title: string, description: string): Observable<boolean>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IAlertService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<IAlertService>;
}
type IConfirmData = {
    title: string;
    description: string;
    type: 'information' | 'success' | 'warning' | 'danger';
    reason?: boolean | undefined;
};
declare class IConfirm {
    data: IConfirmData;
    dialog: IDialogRef<IConfirm>;
    formBuilder: FormBuilder;
    reason: FormControl;
    formGroup: FormGroup;
    formGroupDir: FormGroupDirective;
    get confirmClass(): string;
    submit(): void;
    onSubmit(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IConfirm, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IConfirm, "i-confirm", never, {}, {}, never, never, true, never>;
}
declare class IConfirmService {
    dialog: IDialogService;
    show({ title, description, type, reason }: IConfirmData): Observable<any>;
    information(title: string, description: string): Observable<boolean>;
    success(title: string, description: string): Observable<boolean>;
    warning(title: string, description: string, reason?: boolean): Observable<boolean>;
    danger(title: string, description: string, reason?: boolean): Observable<boolean>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IConfirmService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<IConfirmService>;
}
declare class IDialogModule {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IDialogModule, never>;
    static ɵmod: _angular_core.ɵɵNgModuleDeclaration<IDialogModule, never, [typeof IDialogContainer, typeof IDialogOutlet, typeof IDialogCloseDirective, typeof IDialog, typeof IAlert, typeof IConfirm], [typeof IDialogContainer, typeof IDialogOutlet, typeof IDialogCloseDirective, typeof IDialog, typeof IAlert, typeof IConfirm]>;
    static ɵinj: _angular_core.ɵɵInjectorDeclaration<IDialogModule>;
}

type IPaginatorState = {
    pageIndex: number;
    pageSize: number;
};
type IPaginatorItem = {
    type: 'page';
    pageIndex: number;
    label: string;
    active: boolean;
} | {
    type: 'ellipsis';
    key: string;
};
declare class IPaginator {
    readonly length: _angular_core.InputSignal<number>;
    readonly pageIndex: _angular_core.InputSignal<number>;
    readonly pageSize: _angular_core.InputSignal<number>;
    readonly pageSizeOptions: _angular_core.InputSignal<number[]>;
    readonly onPageChange: _angular_core.OutputEmitterRef<IPaginatorState>;
    private readonly _maxVisiblePages;
    protected readonly pageCount: _angular_core.Signal<number>;
    protected readonly pageItems: _angular_core.Signal<IPaginatorItem[]>;
    trackItem(item: IPaginatorItem): string;
    private _pageItem;
    private _range;
    private emit;
    goToPage(pageIndex: number): void;
    changePageSize(value: number): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IPaginator, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IPaginator, "i-paginator", never, { "length": { "alias": "length"; "required": false; "isSignal": true; }; "pageIndex": { "alias": "pageIndex"; "required": false; "isSignal": true; }; "pageSize": { "alias": "pageSize"; "required": false; "isSignal": true; }; "pageSizeOptions": { "alias": "pageSizeOptions"; "required": false; "isSignal": true; }; }, { "onPageChange": "onPageChange"; }, never, never, true, never>;
}

type ISortDirection = 'asc' | 'desc' | '';
type ISortState = {
    active: string;
    direction: ISortDirection;
};
type ISortConfig = ISortState | ISortState[] | null;
type IGridFilter = string | {
    recursive: true;
    text: string;
    key?: string;
};
type IGridPaginatorInput = false | {
    pageIndex?: number;
    pageSize?: number;
    pageSizeOptions?: number[];
};
type IGridServerSideConfig<_T = any> = {
    totalRowCount: number;
    onSortChange?: (sort: ISortState[]) => void;
    onPageChange?: (page: {
        pageIndex: number;
        pageSize: number;
    }) => void;
    onFilterChange?: (filter: string) => void;
};
type IGridDataSourceConfig<T = any> = {
    sort?: ISortConfig;
    filter?: IGridFilter;
    paginator?: IGridPaginatorInput;
    serverSide?: IGridServerSideConfig<T>;
};
type IGridSelectionMode = false | 'single' | 'multiple';
type IGridSelectionChange<T = any> = {
    selected: T[];
    lastChanged: T | null;
};
type IGridColumnWidth = number | 'fill';
type IGridColumnLike<_T = any> = {
    fieldName?: string;
    title: string;
    sortable: boolean;
    resizable: boolean;
    width?: IGridColumnWidth;
    freeze: boolean;
    headerDef?: TemplateRef<any>;
    cellDef?: TemplateRef<any>;
    isAuto?: boolean | undefined;
};
type IGridHeaderItem<T = any> = {
    kind: 'col';
    col: IGridColumnLike<T>;
} | {
    kind: 'group';
    title: string;
    columns: IGridColumnLike<T>[];
};
declare class IGridDataSource<T = any> {
    private readonly _renderedData$;
    private _rawData;
    private _filter;
    private _recursive;
    private _childrenKey;
    private _sort;
    private _paginatorEnabled;
    private _pageIndex;
    private _pageSize;
    private _pageSizeOptions;
    private _externalDataSub?;
    private _dataSource$?;
    private _serverSide;
    constructor(initialData?: T[], config?: IGridDataSourceConfig);
    get serverSide(): IGridServerSideConfig<T> | null;
    set serverSide(config: IGridServerSideConfig<T> | null);
    private _applyPaginatorConfig;
    get paginatorEnabled(): boolean;
    get pageIndex(): number;
    get pageSize(): number;
    get pageSizeOptions(): number[];
    set paginator(state: {
        pageIndex: number;
        pageSize: number;
    } | null);
    get paginator(): {
        pageIndex: number;
        pageSize: number;
    } | null;
    get data(): T[];
    set data(value: T[]);
    setData(rows: T[], options?: {
        total?: number;
        pageIndex?: number;
        pageSize?: number;
    }): void;
    get data$(): Observable<T[]> | undefined;
    set data$(source: Observable<T[]> | undefined);
    set filter(value: IGridFilter | null | undefined);
    get filter(): string;
    get sort(): ISortState[] | null;
    set sort(value: ISortConfig);
    get length(): number;
    filterPredicate: (data: T, filter: string) => boolean;
    sortAccessor: (data: T, columnId: string) => string | number | null | undefined;
    connect(): Observable<T[]>;
    disconnect(): void;
    private _rowMatchesFilter;
    private _filterRecursiveArray;
    private _filterRecursiveNode;
    private _normalizeSort;
    private _update;
}
declare class IGridHeaderCellDefDirective {
    readonly template: TemplateRef<any>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridHeaderCellDefDirective, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<IGridHeaderCellDefDirective, "[iHeaderCellDef]", never, {}, {}, never, never, true, never>;
}
declare class IGridCellDefDirective {
    readonly template: TemplateRef<any>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridCellDefDirective, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<IGridCellDefDirective, "[iCellDef]", never, {}, {}, never, never, true, never>;
}
declare class IGridRowDefDirective<_T = any> implements OnInit {
    iRowDefExpandSingle: boolean;
    readonly template: TemplateRef<any>;
    private readonly vcr;
    ngOnInit(): void;
    static ngTemplateContextGuard<T>(_dir: IGridRowDefDirective<T>, _ctx: any): _ctx is {
        $implicit: T;
        row: T;
        index: number;
    };
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridRowDefDirective<any>, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<IGridRowDefDirective<any>, "[iRowDef]", never, { "iRowDefExpandSingle": { "alias": "iRowDefExpandSingle"; "required": false; }; }, {}, never, never, true, never>;
}
declare class IGridExpandableRow {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridExpandableRow, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGridExpandableRow, "i-grid-expandable-row", never, {}, {}, never, ["*"], true, never>;
}
declare class IGridHeaderRowDirective {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridHeaderRowDirective, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<IGridHeaderRowDirective, "i-grid-header-row", never, {}, {}, never, never, true, never>;
}
declare class IGridRowDirective {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridRowDirective, never>;
    static ɵdir: _angular_core.ɵɵDirectiveDeclaration<IGridRowDirective, "i-grid-row", never, {}, {}, never, never, true, never>;
}
declare class IGridHeaderCellGroup {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridHeaderCellGroup, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGridHeaderCellGroup, "i-grid-header-cell-group", never, {}, {}, never, ["*"], true, never>;
}
declare class IGridHeaderCellGroupColumns {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridHeaderCellGroupColumns, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGridHeaderCellGroupColumns, "i-grid-header-cell-group-columns", never, {}, {}, never, ["*"], true, never>;
}
declare class IGridColumn<T = any> implements IGridColumnLike<T> {
    fieldName: string;
    title: string;
    sortable: boolean;
    resizable: boolean;
    width?: IGridColumnWidth;
    freeze: boolean;
    headerDef?: TemplateRef<any>;
    cellDef?: TemplateRef<any>;
    isAuto?: boolean | undefined;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridColumn<any>, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGridColumn<any>, "i-grid-column", never, { "fieldName": { "alias": "fieldName"; "required": true; }; "title": { "alias": "title"; "required": false; }; "sortable": { "alias": "sortable"; "required": false; }; "resizable": { "alias": "resizable"; "required": false; }; "width": { "alias": "width"; "required": false; }; "freeze": { "alias": "freeze"; "required": false; }; }, {}, ["headerDef", "cellDef"], never, true, never>;
    static ngAcceptInputType_freeze: unknown;
}
declare class IGridCustomColumn<T = any> implements IGridColumnLike<T> {
    title: string;
    sortable: boolean;
    resizable: boolean;
    width?: IGridColumnWidth;
    freeze: boolean;
    fieldName?: string;
    headerDef?: TemplateRef<any>;
    cellDef?: TemplateRef<any>;
    isAuto?: boolean | undefined;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridCustomColumn<any>, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGridCustomColumn<any>, "i-grid-custom-column", never, { "title": { "alias": "title"; "required": false; }; "sortable": { "alias": "sortable"; "required": false; }; "resizable": { "alias": "resizable"; "required": false; }; "width": { "alias": "width"; "required": false; }; "freeze": { "alias": "freeze"; "required": false; }; }, {}, ["headerDef", "cellDef"], never, true, never>;
    static ngAcceptInputType_freeze: unknown;
}
declare class IGridColumnGroup<_T = any> {
    title: string;
    columns: QueryList<IGridColumn>;
    customColumns: QueryList<IGridCustomColumn>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridColumnGroup<any>, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGridColumnGroup<any>, "i-grid-column-group", never, { "title": { "alias": "title"; "required": false; }; }, {}, ["columns", "customColumns"], never, true, never>;
}
declare class IGridCell {
    column?: IGridColumnLike<any>;
    fixedWidth?: number;
    private readonly hostDataColumn;
    private readonly hostCustomColumn;
    private readonly grid;
    private get _column();
    get flex(): string;
    private get _isFrozen();
    get frozenClass(): boolean;
    get stickyPosition(): string | null;
    get stickyLeft(): number | null;
    get stickyZ(): number | null;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridCell, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGridCell, "i-grid-cell", never, { "column": { "alias": "column"; "required": false; }; "fixedWidth": { "alias": "fixedWidth"; "required": false; }; }, {}, never, ["*"], true, never>;
}
declare class IGridHeaderCell {
    column?: IGridColumnLike<any>;
    fixedWidth?: number;
    private _isResizing;
    private _startX;
    private _startWidth;
    private readonly _minWidth;
    private readonly el;
    private readonly grid;
    private readonly hostDataColumn;
    private readonly hostCustomColumn;
    private get _column();
    private get _columnId();
    private get _direction();
    private get _sortableFlag();
    get resizable(): boolean;
    get flex(): string;
    get sortable(): boolean;
    get isSorted(): boolean;
    get isSortedAsc(): boolean;
    get isSortedDesc(): boolean;
    get isResizableClass(): boolean;
    get showIcon(): boolean;
    get iconName(): string;
    private get _isFrozen();
    get frozenClass(): boolean;
    get stickyPosition(): string | null;
    get stickyLeft(): number | null;
    get stickyZ(): number | null;
    onClick(): void;
    onResizeMouseDown(event: MouseEvent): void;
    onDocumentMouseMove(event: MouseEvent): void;
    onDocumentMouseUp(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridHeaderCell, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGridHeaderCell, "i-grid-header-cell", never, { "column": { "alias": "column"; "required": false; }; "fixedWidth": { "alias": "fixedWidth"; "required": false; }; }, {}, never, ["*"], true, never>;
}
declare class IGridViewport {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridViewport, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGridViewport, "i-grid-viewport", never, {}, {}, never, ["*"], true, never>;
}
declare class IGrid<T> implements AfterContentInit, OnChanges, OnDestroy {
    dataSource: IGridDataSource<T> | T[];
    selectionMode: IGridSelectionMode;
    tree: string | boolean | null;
    treeIndent: number;
    trackBy?: (row: T) => any;
    treeColumn?: string;
    treeInitialExpandLevel: number | null;
    showNumberColumn: boolean;
    sortMode: 'multi' | 'single';
    get showNumberColumnEffective(): boolean;
    readonly onSelectionChange: EventEmitter<IGridSelectionChange<T>>;
    readonly onRowClick: EventEmitter<T>;
    readonly onRowExpandChange: EventEmitter<{
        row: T;
        expanded: boolean;
    }>;
    readonly onExpandedRowsChange: EventEmitter<T[]>;
    readonly onServerSortChange: EventEmitter<ISortState[]>;
    readonly onServerPageChange: EventEmitter<{
        pageIndex: number;
        pageSize: number;
    }>;
    readonly onServerFilterChange: EventEmitter<string>;
    columnDefs: QueryList<IGridColumn>;
    customColumnDefs: QueryList<IGridCustomColumn>;
    columnGroupDefs: QueryList<IGridColumnGroup>;
    expandableRowDef?: IGridRowDefDirective<T>;
    get hasExpandableRow(): boolean;
    columns: IGridColumnLike[];
    headerItems: IGridHeaderItem[];
    renderedData: T[];
    currentFilterText: string;
    sortStates: ISortState[];
    private _columnWidths;
    private _dataSub?;
    private _selection;
    private _expanded;
    private readonly _id;
    private readonly _defaultColumnWidth;
    readonly selectionColumnWidth = 32;
    readonly numberColumnWidth = 60;
    readonly expandColumnWidth = 32;
    private _numberColumnInternal?;
    private _treeMeta;
    private _treeRoots;
    get numberColumn(): IGridColumnLike;
    expandRow(row: T): void;
    collapseRow(row: T): void;
    toggleRowExpanded(row: T): void;
    isRowExpanded(row: T): boolean;
    getExpandedRows(): T[];
    expandAll(): void;
    collapseAll(): void;
    get allVisibleExpanded(): boolean;
    onToggleAllExpanded(): void;
    onExpandToggle(row: T, event?: MouseEvent): void;
    private _setExpanded;
    get treeEnabled(): boolean;
    get treeChildrenKey(): string;
    private _getInitialExpandLevelInternal;
    private _shouldRowStartExpanded;
    private _getTreeChildren;
    private _getTreeDescendants;
    private _buildTreeMeta;
    private _rebuildTreeRendered;
    getRowLevel(row: T): number;
    getTreeIndentPx(row: T): number;
    hasChildren(row: T): boolean;
    isExpanded(row: T): boolean;
    get allTreeExpanded(): boolean;
    get anyTreeExpanded(): boolean;
    onToggleAllTree(): void;
    toggleRow(row: T): void;
    onTreeToggle(row: T, event?: MouseEvent): void;
    private _getTreeHostFieldName;
    isTreeHostColumn(col: IGridColumnLike): boolean;
    isRowSelected(row: T): boolean;
    getRowChecked(row: T): boolean;
    getRowIndeterminate(row: T): boolean;
    get selectedRows(): T[];
    get allVisibleSelected(): boolean;
    get someVisibleSelected(): boolean;
    private _emitSelectionChange;
    private _selectSingle;
    private _toggleMultiple;
    private _setBranchSelection;
    private _syncSelectionUpwardsFrom;
    onRowSelectionToggle(row: T): void;
    onToggleAllVisible(): void;
    clearSelection(): void;
    private _reconcileSelectionWithData;
    private _reconcileExpandedWithData;
    private _getAllDataRows;
    getColumnDirection(columnId: string): ISortDirection;
    sort(column: IGridColumnLike<any>): void;
    private _applySortToDataSource;
    getColumnWidth(column: IGridColumnLike<any>): number | null;
    getColumnFlex(column: IGridColumnLike<any>): string;
    setColumnWidth(column: IGridColumnLike<any>, width: number): void;
    private _getFrozenEndIndex;
    get hasFrozenColumns(): boolean;
    isColumnFrozen(column: IGridColumnLike<any>): boolean;
    getColumnStickyLeft(column: IGridColumnLike<any>): number | null;
    private _getSpecialColumnsLeftOffset;
    getStickyLeftForExpandColumn(): number;
    getStickyLeftForSelectionColumn(): number;
    getStickyLeftForNumberColumn(): number;
    get hasPagination(): boolean;
    get totalLength(): number;
    get pageIndex(): number;
    get pageSize(): number;
    get pageSizeOptions(): number[];
    onPageChange(event: {
        pageIndex: number;
        pageSize: number;
    }): void;
    ngAfterContentInit(): void;
    ngOnChanges(changes: SimpleChanges): void;
    ngOnDestroy(): void;
    private _applyExistingDataSourceSort;
    private _rebuildColumnsAndHeader;
    private _seedColumnWidths;
    private _buildAutoColumnsFromData;
    private _updateCurrentFilterText;
    private _connectData;
    onRowClicked(row: T): void;
    get singleSelectionName(): string;
    getRowNumber(visibleRowIndex: number): number;
    getFrozenColumnZ(column: IGridColumnLike<any>): number;
    getColumnTrack(col: IGridColumnLike, index: number): string;
    getHeaderItemTrack(item: IGridHeaderItem, index: number): string;
    getRowTrack(row: T, index: number): any;
    private _hasExplicitColumns;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGrid<any>, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IGrid<any>, "i-grid", ["iGrid"], { "dataSource": { "alias": "dataSource"; "required": false; }; "selectionMode": { "alias": "selectionMode"; "required": false; }; "tree": { "alias": "tree"; "required": false; }; "treeIndent": { "alias": "treeIndent"; "required": false; }; "trackBy": { "alias": "trackBy"; "required": false; }; "treeColumn": { "alias": "treeColumn"; "required": false; }; "treeInitialExpandLevel": { "alias": "treeInitialExpandLevel"; "required": false; }; "showNumberColumn": { "alias": "showNumberColumn"; "required": false; }; "sortMode": { "alias": "sortMode"; "required": false; }; }, { "onSelectionChange": "onSelectionChange"; "onRowClick": "onRowClick"; "onRowExpandChange": "onRowExpandChange"; "onExpandedRowsChange": "onExpandedRowsChange"; "onServerSortChange": "onServerSortChange"; "onServerPageChange": "onServerPageChange"; "onServerFilterChange": "onServerFilterChange"; }, ["expandableRowDef", "columnDefs", "customColumnDefs", "columnGroupDefs"], never, true, never>;
    static ngAcceptInputType_showNumberColumn: unknown;
}
declare const I_GRID_DECLARATIONS: (typeof IGridExpandableRow)[];
declare class IGridModule {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IGridModule, never>;
    static ɵmod: _angular_core.ɵɵNgModuleDeclaration<IGridModule, never, [typeof IGrid, typeof IGridViewport, typeof IGridColumn, typeof IGridCustomColumn, typeof IGridColumnGroup, typeof IGridHeaderCellDefDirective, typeof IGridCellDefDirective, typeof IGridRowDefDirective, typeof IGridExpandableRow, typeof IGridHeaderCell, typeof IGridCell, typeof IGridHeaderRowDirective, typeof IGridRowDirective, typeof IGridHeaderCellGroup, typeof IGridHeaderCellGroupColumns, typeof IPaginator], [typeof IGrid, typeof IGridViewport, typeof IGridColumn, typeof IGridCustomColumn, typeof IGridColumnGroup, typeof IGridHeaderCellDefDirective, typeof IGridCellDefDirective, typeof IGridRowDefDirective, typeof IGridExpandableRow, typeof IGridHeaderCell, typeof IGridCell, typeof IGridHeaderRowDirective, typeof IGridRowDirective, typeof IGridHeaderCellGroup, typeof IGridHeaderCellGroupColumns, typeof IPaginator]>;
    static ɵinj: _angular_core.ɵɵInjectorDeclaration<IGridModule>;
}

declare class IHighlightPipe implements PipeTransform {
    transform(value: string, search: string): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IHighlightPipe, never>;
    static ɵpipe: _angular_core.ɵɵPipeDeclaration<IHighlightPipe, "highlight", true>;
}

type IRoute = Omit<Route, 'data' | 'children'> & {
    data: {
        title: string;
        [key: string]: any;
    };
    children?: IRoutes;
};
type IRoutes = IRoute[];
type IBreadcrumbItem = {
    label: string;
    url?: string;
};
type IMenu = {
    menuId: number;
    menuName: string;
    route?: string | null;
    menuTypeId: number;
    parentId: number;
    sequence: number;
    icon?: string | null;
    child?: IMenu[];
    level: number;
    visibility?: string;
    selected?: boolean;
    openInId?: number;
    versionCode?: string;
    applicationCode?: string;
    applicationUrl?: string;
};
type IUser = {
    employeeCode: string;
    fullName: string;
    userImagePath: string;
};
type IHNavigationSnapshot = {
    fullUrl: string;
    basePath: string;
    params: Record<string, any>;
    query: Record<string, any>;
};
declare class IHTitleBreadcrumbService {
    readonly titleOverride: _angular_core.WritableSignal<string | null>;
    readonly breadcrumbsOverride: _angular_core.WritableSignal<IBreadcrumbItem[] | null>;
    setTitle(title: string | null): void;
    setBreadcrumbs(items: IBreadcrumbItem[] | null): void;
    clear(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IHTitleBreadcrumbService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<IHTitleBreadcrumbService>;
}
declare class IHContent {
    private readonly router;
    private readonly activatedRoute;
    private readonly baseHref;
    readonly shell: IHTitleBreadcrumbService;
    sidebarVisibility: boolean;
    readonly onSidebarToggled: _angular_core.OutputEmitterRef<boolean>;
    readonly breadcrumb$: Observable<IBreadcrumbItem[]>;
    readonly pageTitle$: Observable<string | null>;
    private buildBreadcrumb;
    toggleSidebar(): void;
    onOverrideBreadcrumbClick(e: MouseEvent): void;
    private normalizeBaseHref;
    private normalizePath;
    /**
     * RouterLink will prefix baseHref automatically.
     * So we must NOT include baseHref in the value passed to [routerLink].
     *
     * baseHref "/-/" examples:
     * - "/-/dashboard" -> "/dashboard"
     * - "/dashboard"   -> "/dashboard"
     * - "/"            -> "/"
     */
    overrideRouterLink(url: string): string;
    /**
     * Browser href must include baseHref so "open in new tab" goes to the correct URL.
     *
     * baseHref "/-/" examples:
     * - "/dashboard"   -> "/-/dashboard"
     * - "/-/dashboard" -> "/-/dashboard"
     * - "/"            -> "/-/"
     */
    overrideHref(url: string): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IHContent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IHContent, "ih-content", never, {}, { "onSidebarToggled": "onSidebarToggled"; }, never, never, true, never>;
}
declare class IHMenu {
    menu: _angular_core.InputSignal<IMenu | undefined>;
    selectedMenuId: _angular_core.InputSignal<number | null>;
    filter: _angular_core.InputSignal<string>;
    readonly clicked: _angular_core.OutputEmitterRef<any>;
    menus: _angular_core.Signal<readonly IHMenu[]>;
    menuItemRef: _angular_core.Signal<ElementRef<HTMLElement> | undefined>;
    /** only true for the *leaf* menu that matches selectedMenuId */
    isSelected: _angular_core.Signal<boolean>;
    constructor();
    indent(level: number): number[];
    click(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IHMenu, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IHMenu, "ih-menu", never, { "menu": { "alias": "menu"; "required": false; "isSignal": true; }; "selectedMenuId": { "alias": "selectedMenuId"; "required": false; "isSignal": true; }; "filter": { "alias": "filter"; "required": false; "isSignal": true; }; }, { "clicked": "clicked"; }, never, never, true, never>;
}
declare class IHSidebar {
    private router;
    user$: _angular_core.InputSignal<Observable<IUser>>;
    menusInput$: _angular_core.InputSignal<Observable<IMenu[]>>;
    visible: _angular_core.InputSignal<boolean>;
    footerText: _angular_core.InputSignal<string>;
    menus$: Observable<IMenu[]>;
    queryParams: any;
    menuSearch: FormControl<string | null>;
    menuFilter: _angular_core.WritableSignal<string>;
    keyboardNavActive: _angular_core.WritableSignal<boolean>;
    selectedIndex: _angular_core.WritableSignal<number | null>;
    selectedMenuId: _angular_core.WritableSignal<number | null>;
    private navigableMenus;
    private originalMenus$;
    constructor();
    private buildMenusStream;
    private filterMenuTree;
    private filterMenuBranch;
    private updateNavigableMenus;
    private flattenNavigableMenus;
    onSearchKeyDown(event: KeyboardEvent): void;
    private ensureKeyboardNavActive;
    private moveSelection;
    private activateSelected;
    private menuFilterQueryParams;
    private appendMenuFilterToUrl;
    private navigateToMenu;
    updateUrl(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IHSidebar, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IHSidebar, "ih-sidebar", never, { "user$": { "alias": "user$"; "required": true; "isSignal": true; }; "menusInput$": { "alias": "menusInput$"; "required": true; "isSignal": true; }; "visible": { "alias": "visible"; "required": false; "isSignal": true; }; "footerText": { "alias": "footerText"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class ILoading {
    readonly label: _angular_core.InputSignal<string>;
    readonly light: _angular_core.InputSignal<boolean>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ILoading, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ILoading, "i-loading", never, { "label": { "alias": "label"; "required": false; "isSignal": true; }; "light": { "alias": "light"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

type IPillSize = '2xs' | 'xs' | 'sm' | 'md' | 'lg';
type IPillVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger';
declare class IPill {
    /**
     * ✅ Autocomplete for IIconName
     * ✅ Still allow any string (raw FA classes, custom classes, etc.)
     */
    icon: _angular_core.InputSignal<"add" | "angle-down" | "angle-up" | "arrow-down" | "arrow-up" | "back" | "bars" | "cancel" | "calendar" | "check" | "check-circle" | "code" | "delete" | "edit" | "ellipsis" | "exclamation" | "file-excel" | "file-pdf" | "folder-open" | "hashtag" | "info" | "layer-group" | "link" | "maximize" | "map-marker" | "next" | "prev" | "up" | "down" | "save" | "signature" | "sort-asc" | "sort-dsc" | "sync" | "tags" | "user" | "users" | "unlock" | "upload" | "view" | "x" | "x-circle" | (string & {}) | undefined>;
    size: _angular_core.InputSignal<IPillSize>;
    variant: _angular_core.InputSignal<IPillVariant>;
    disabled: _angular_core.InputSignalWithTransform<boolean, unknown>;
    /** show close button */
    closable: _angular_core.InputSignalWithTransform<boolean, unknown>;
    readonly onClose: _angular_core.OutputEmitterRef<MouseEvent>;
    readonly onClick: _angular_core.OutputEmitterRef<MouseEvent>;
    handleHostClick(e: MouseEvent): void;
    handleClose(e: MouseEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IPill, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IPill, "i-pill", never, { "icon": { "alias": "icon"; "required": false; "isSignal": true; }; "size": { "alias": "size"; "required": false; "isSignal": true; }; "variant": { "alias": "variant"; "required": false; "isSignal": true; }; "disabled": { "alias": "disabled"; "required": false; "isSignal": true; }; "closable": { "alias": "closable"; "required": false; "isSignal": true; }; }, { "onClose": "onClose"; "onClick": "onClick"; }, never, ["*"], true, never>;
}

declare class ISection {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISection, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISection, "i-section", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionHeader {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionHeader, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISectionHeader, "i-section-header", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionSubHeader {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionSubHeader, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISectionSubHeader, "i-section-sub-header", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionFilter {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionFilter, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISectionFilter, "i-section-filter", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionBody {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionBody, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISectionBody, "i-section-body", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionFooter {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionFooter, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISectionFooter, "i-section-footer", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionTabHeader {
    tpl: _angular_core.Signal<TemplateRef<unknown>>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionTabHeader, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISectionTabHeader, "i-section-tab-header", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionTabContent {
    tpl: _angular_core.Signal<TemplateRef<unknown>>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionTabContent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISectionTabContent, "i-section-tab-content", never, {}, {}, never, ["*"], true, never>;
}
declare class ISectionTab {
    title: _angular_core.InputSignal<string>;
    opened: _angular_core.InputSignalWithTransform<boolean, any>;
    badge: _angular_core.InputSignalWithTransform<number | true | null | undefined, any>;
    _badgeEnabled: _angular_core.WritableSignal<boolean>;
    _badgeValue: _angular_core.WritableSignal<number | null>;
    headerCmp: _angular_core.Signal<ISectionTabHeader | undefined>;
    contentCmp: _angular_core.Signal<ISectionTabContent | undefined>;
    defaultHeaderTpl: _angular_core.Signal<TemplateRef<unknown>>;
    defaultContentTpl: _angular_core.Signal<TemplateRef<unknown>>;
    headerTpl: _angular_core.WritableSignal<TemplateRef<unknown> | null>;
    contentTpl: _angular_core.WritableSignal<TemplateRef<unknown> | null>;
    _active: boolean;
    constructor();
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionTab, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISectionTab, "i-section-tab", never, { "title": { "alias": "title"; "required": false; "isSignal": true; }; "opened": { "alias": "opened"; "required": false; "isSignal": true; }; "badge": { "alias": "badge"; "required": false; "isSignal": true; }; }, {}, ["headerCmp", "contentCmp"], ["*"], true, never>;
}
declare class ISectionTabs {
    tabs: _angular_core.Signal<readonly ISectionTab[]>;
    /** optional controlled mode */
    selectedIndex: _angular_core.InputSignal<number | null>;
    /** ✅ standardized output name (Angular + React parity) */
    readonly onSelectedIndexChange: _angular_core.OutputEmitterRef<number>;
    /**
     * height:
     * - "wrap" (default) => content height depends on each tab
     * - "300" / 300 / "300px" => fixed content height (px) + internal scroll
     */
    height: _angular_core.InputSignalWithTransform<any, any>;
    private _contentHeightPx;
    contentHeightPx: _angular_core.Signal<number | null>;
    isFixedHeight: _angular_core.Signal<boolean>;
    tabsArr: ISectionTab[];
    activeIndex: number;
    private readonly cdr;
    activeTab: _angular_core.Signal<ISectionTab | null>;
    constructor();
    activate(index: number): void;
    activateByTab(tab: ISectionTab): void;
    private setActive;
    private isValidIndex;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionTabs, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ISectionTabs, "i-section-tabs", never, { "selectedIndex": { "alias": "selectedIndex"; "required": false; "isSignal": true; }; "height": { "alias": "height"; "required": false; "isSignal": true; }; }, { "onSelectedIndexChange": "onSelectedIndexChange"; }, ["tabs"], never, true, never>;
}
declare class ISectionModule {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ISectionModule, never>;
    static ɵmod: _angular_core.ɵɵNgModuleDeclaration<ISectionModule, never, [typeof ISection, typeof ISectionHeader, typeof ISectionSubHeader, typeof ISectionFilter, typeof ISectionBody, typeof ISectionFooter, typeof ISectionTabs, typeof ISectionTab, typeof ISectionTabHeader, typeof ISectionTabContent], [typeof ISection, typeof ISectionHeader, typeof ISectionSubHeader, typeof ISectionFilter, typeof ISectionBody, typeof ISectionFooter, typeof ISectionTabs, typeof ISectionTab, typeof ISectionTabHeader, typeof ISectionTabContent]>;
    static ɵinj: _angular_core.ɵɵInjectorDeclaration<ISectionModule>;
}

declare class ITextArea implements ControlValueAccessor {
    placeholder: string;
    /** Whether the textarea is read-only. */
    readonly: boolean;
    rows: number;
    invalid: boolean;
    get value(): string | null;
    set value(v: string | null);
    textareaRef: ElementRef<HTMLTextAreaElement>;
    /** Internal value storage. */
    protected _value: string | null;
    /** Current disabled state. */
    isDisabled: boolean;
    get disabled(): boolean;
    set disabled(value: boolean);
    private onChange;
    private onTouched;
    writeValue(value: string | null): void;
    registerOnChange(fn: (value: string | null) => void): void;
    /**
     * Registers a callback function that should be called when the control is touched.
     * Part of the ControlValueAccessor interface.
     *
     * @param fn - The callback function
     */
    registerOnTouched(fn: () => void): void;
    /**
     * Sets the disabled state of the control.
     * Part of the ControlValueAccessor interface.
     *
     * @param isDisabled - Whether the control should be disabled
     */
    setDisabledState(isDisabled: boolean): void;
    handleInput(event: Event): void;
    handleBlur(): void;
    handleHostClick(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ITextArea, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ITextArea, "i-textarea", never, { "placeholder": { "alias": "placeholder"; "required": false; }; "readonly": { "alias": "readonly"; "required": false; }; "rows": { "alias": "rows"; "required": false; }; "invalid": { "alias": "invalid"; "required": false; }; "value": { "alias": "value"; "required": false; }; "disabled": { "alias": "disabled"; "required": false; }; }, {}, never, never, true, never>;
}
declare class IFCTextArea implements ControlValueAccessor, OnDestroy {
    innerTextarea: ITextArea;
    private readonly cdr;
    private readonly ngControl;
    /** Optional FormGroupDirective for form submission tracking. */
    private readonly formDir;
    /** Subscription to form submit events. */
    private submitSub?;
    /** Label text displayed above the textarea. */
    label: string;
    /** Placeholder text for the textarea. */
    placeholder: string;
    /** Whether the textarea is read-only. */
    readonly: boolean;
    /** Number of visible text rows. */
    rows: number;
    /** Custom error messages for validation errors. */
    errorMessage?: IFormControlErrorMessage;
    /**
     * Value of the textarea.
     * Supports both two-way binding and form control usage.
     */
    get value(): string | null;
    set value(v: string | null);
    /** Internal value storage. */
    protected _value: string | null;
    /** Current disabled state. */
    isDisabled: boolean;
    /** ControlValueAccessor change callback. */
    private onChange;
    /** ControlValueAccessor touched callback. */
    private onTouched;
    /**
     * Constructor that sets up form control integration.
     * Registers this component as the value accessor and subscribes to form submit events.
     */
    constructor();
    /**
     * Cleanup lifecycle hook.
     * Unsubscribes from form submit events.
     */
    ngOnDestroy(): void;
    /**
     * Writes a new value from the form model into the view.
     * Part of the ControlValueAccessor interface.
     *
     * @param v - The new textarea value
     */
    writeValue(v: string | null): void;
    /**
     * Registers a callback function that should be called when the control's value changes.
     * Part of the ControlValueAccessor interface.
     *
     * @param fn - The callback function
     */
    registerOnChange(fn: (v: string | null) => void): void;
    /**
     * Registers a callback function that should be called when the control is touched.
     * Part of the ControlValueAccessor interface.
     *
     * @param fn - The callback function
     */
    registerOnTouched(fn: () => void): void;
    /**
     * Sets the disabled state of the control.
     * Part of the ControlValueAccessor interface.
     *
     * @param isDisabled - Whether the control should be disabled
     */
    setDisabledState(isDisabled: boolean): void;
    /**
     * Handles input events from the inner textarea component.
     * Propagates the value change to the form control.
     *
     * @param event - The input event from the inner textarea
     */
    handleInnerInput(event: Event): void;
    /**
     * Handles focus-out events from the inner textarea.
     * Marks the control as touched.
     */
    handleInnerFocusOut(): void;
    /**
     * Focuses the inner textarea element.
     * Called when clicking on the label.
     */
    focusInnerTextarea(): void;
    /**
     * Determines if the control is invalid and should show error messages.
     * Considers form submission state and control touched/dirty state.
     *
     * @returns True if the control should display as invalid
     */
    get controlInvalid(): boolean;
    /**
     * Checks if the control has a required validator.
     *
     * @returns True if the control is required
     */
    get required(): boolean;
    /**
     * Gets the resolved error message for the current validation state.
     *
     * @returns The error message to display, or null if no error
     */
    get resolvedErrorText(): string | null;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IFCTextArea, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IFCTextArea, "i-fc-textarea", never, { "label": { "alias": "label"; "required": false; }; "placeholder": { "alias": "placeholder"; "required": false; }; "readonly": { "alias": "readonly"; "required": false; }; "rows": { "alias": "rows"; "required": false; }; "errorMessage": { "alias": "errorMessage"; "required": false; }; "value": { "alias": "value"; "required": false; }; }, {}, never, never, true, never>;
}

type IToggleSize = 'xs' | 'sm' | 'md' | 'lg';
declare class IToggle implements ControlValueAccessor {
    disabled: boolean;
    labelPosition: 'left' | 'right';
    size: IToggleSize;
    checked: boolean;
    readonly onChange: EventEmitter<boolean>;
    readonly onTouched: EventEmitter<void>;
    inputRef: ElementRef<HTMLInputElement>;
    readonly baseClass = true;
    get activeClass(): boolean;
    get disabledClass(): boolean;
    get labelLeftClass(): boolean;
    get toggleHeight(): string | null;
    get toggleWidth(): string | null;
    get toggleHandleSize(): string | null;
    private cvaOnChange;
    private cvaOnTouched;
    writeValue(value: boolean | null): void;
    registerOnChange(fn: (value: boolean) => void): void;
    registerOnTouched(fn: () => void): void;
    setDisabledState(isDisabled: boolean): void;
    handleNativeChange(e: Event): void;
    handleBlur(): void;
    private isInteractiveElement;
    onHostClick(e: MouseEvent): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IToggle, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<IToggle, "i-toggle", never, { "disabled": { "alias": "disabled"; "required": false; }; "labelPosition": { "alias": "labelPosition"; "required": false; }; "size": { "alias": "size"; "required": false; }; }, { "onChange": "onChange"; "onTouched": "onTouched"; }, never, ["*"], true, never>;
}

declare class IUI {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<IUI, never>;
    static ɵmod: _angular_core.ɵɵNgModuleDeclaration<IUI, never, [typeof IAvatar, typeof IButton, typeof ICardModule, typeof ICodeViewerModule, typeof IDatepicker, typeof IFCDatepicker, typeof IDialogModule, typeof IGridModule, typeof IHContent, typeof IHSidebar, typeof IIcon, typeof IInputModule, typeof ILoading, typeof ISectionModule, typeof ISelect, typeof IFCSelect, typeof ITextArea, typeof IFCTextArea, typeof IToggle, typeof IPill], [typeof IAvatar, typeof IButton, typeof ICardModule, typeof ICodeViewerModule, typeof IDatepicker, typeof IFCDatepicker, typeof IDialogModule, typeof IGridModule, typeof IHContent, typeof IHSidebar, typeof IIcon, typeof IInputModule, typeof ILoading, typeof ISectionModule, typeof ISelect, typeof IFCSelect, typeof ITextArea, typeof IFCTextArea, typeof IToggle, typeof IPill]>;
    static ɵinj: _angular_core.ɵɵInjectorDeclaration<IUI>;
}

export { IAlert, IAlertService, IAvatar, IButton, ICard, ICardBody, ICardFooter, ICardImage, ICardModule, ICodeViewer, ICodeViewerModule, IConfirm, IConfirmService, IDatepicker, IDialog, IDialogCloseDirective, IDialogContainer, IDialogModule, IDialogOutlet, IDialogRef, IDialogService, IFCDatepicker, IFCInput, IFCSelect, IFCTextArea, IGrid, IGridCell, IGridCellDefDirective, IGridColumn, IGridColumnGroup, IGridCustomColumn, IGridDataSource, IGridExpandableRow, IGridHeaderCell, IGridHeaderCellDefDirective, IGridHeaderCellGroup, IGridHeaderCellGroupColumns, IGridHeaderRowDirective, IGridModule, IGridRowDefDirective, IGridRowDirective, IGridViewport, IHContent, IHMenu, IHSidebar, IHTitleBreadcrumbService, IHighlightPipe, IIcon, IInput, IInputAddon, IInputMaskDirective, IInputModule, ILoading, IPaginator, IPill, ISection, ISectionBody, ISectionFilter, ISectionFooter, ISectionHeader, ISectionModule, ISectionSubHeader, ISectionTab, ISectionTabContent, ISectionTabHeader, ISectionTabs, ISelect, ISelectOptionDefDirective, ITextArea, IToggle, IUI, I_DIALOG_DATA, I_GRID_DECLARATIONS, I_ICON_NAMES, I_ICON_SIZES, isControlRequired, resolveControlErrorMessage };
export type { IAlertData, IBreadcrumbItem, IButtonSize, IButtonType, IButtonVariant, IConfirmData, IDatepickerPanelPosition, IDialogAction, IDialogActionCancel, IDialogActionConfirm, IDialogActionCustom, IDialogActionOK, IDialogActionObject, IDialogActionSave, IDialogActionType, IDialogActionTypes, IDialogConfig, IErrorContext, IFormControlErrorMessage, IGridColumnLike, IGridColumnWidth, IGridDataSourceConfig, IGridFilter, IGridHeaderItem, IGridPaginatorInput, IGridSelectionChange, IGridSelectionMode, IGridServerSideConfig, IHNavigationSnapshot, IIconName, IIconSize, IInputAddonButton, IInputAddonIcon, IInputAddonKind, IInputAddonLink, IInputAddonLoading, IInputAddonText, IInputAddonType, IInputAddons, IInputMask, IInputMaskType, IMenu, IPaginatorState, IPillSize, IPillVariant, IRoute, IRoutes, ISelectChange, ISelectOptionContext, ISelectPanelPosition, ISortConfig, ISortDirection, ISortState, IToggleSize, IUISize, IUIVariant, IUser };
