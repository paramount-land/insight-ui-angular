import * as i0 from '@angular/core';
import { input, computed, ChangeDetectionStrategy, Component, HostBinding, booleanAttribute, output, isDevMode, effect, NgModule, inject, ChangeDetectorRef, viewChild, signal, ElementRef, HostListener, Directive, forwardRef, Pipe, TemplateRef, contentChild, NgZone, Renderer2, Input, ViewChild, InjectionToken, Injectable, Injector, EventEmitter, Output, ViewContainerRef, ContentChild, ContentChildren, viewChildren, contentChildren } from '@angular/core';
import * as i1$1 from '@angular/common';
import { NgClass, NgTemplateOutlet, CommonModule, formatDate, NgComponentOutlet, NgStyle, AsyncPipe, APP_BASE_HREF } from '@angular/common';
import { RouterLink, Router, ActivatedRoute, NavigationEnd, RouterOutlet } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, Subject, BehaviorSubject, map, filter, startWith, shareReplay, tap, combineLatest } from 'rxjs';
import * as i1 from '@angular/forms';
import { Validators, NG_VALUE_ACCESSOR, NgControl, FormGroupDirective, FormBuilder, FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';

const I_ICON_NAMES = {
    add: 'fa-solid fa-plus',
    'angle-down': 'fa-solid fa-angle-down',
    'angle-up': 'fa-solid fa-angle-up',
    'arrow-down': 'fa-solid fa-arrow-down',
    'arrow-up': 'fa-solid fa-arrow-up',
    back: 'fa-solid fa-chevron-left',
    bars: 'fa-solid fa-bars',
    cancel: 'fa-solid fa-xmark',
    calendar: 'fa-solid fa-calendar-days',
    check: 'fa-solid fa-check',
    'check-circle': 'fa-solid fa-circle-check',
    code: 'fa-solid fa-code',
    delete: 'fa-solid fa-trash',
    edit: 'fa-solid fa-pen',
    ellipsis: 'fa-solid fa-ellipsis',
    exclamation: 'fa-solid fa-circle-exclamation',
    'file-excel': 'fa-solid fa-file-excel',
    'file-pdf': 'fa-solid fa-file-pdf',
    'folder-open': 'fa-solid fa-folder-open',
    hashtag: 'fa-solid fa-hashtag',
    info: 'fa-solid fa-circle-info',
    'layer-group': 'fa-solid fa-layer-group',
    link: 'fa-solid fa-arrow-up-right-from-square',
    maximize: 'fa-solid fa-window-maximize',
    'map-marker': 'fa-solid fa-location-dot',
    next: 'fa-solid fa-chevron-right',
    prev: 'fa-solid fa-chevron-left',
    up: 'fa-solid fa-angle-up',
    down: 'fa-solid fa-angle-down',
    save: 'fa-solid fa-floppy-disk',
    signature: 'fa-solid fa-file-signature',
    'sort-asc': 'fa-solid fa-arrow-down-a-z',
    'sort-dsc': 'fa-solid fa-arrow-down-z-a',
    sync: 'fa-solid fa-arrows-rotate',
    tags: 'fa-solid fa-tags',
    user: 'fa-solid fa-user',
    users: 'fa-solid fa-users',
    unlock: 'fa-solid fa-unlock',
    upload: 'fa-solid fa-cloud-arrow-up',
    view: 'fa-solid fa-eye',
    x: 'fa-solid fa-xmark',
    'x-circle': 'fa-solid fa-circle-xmark',
};
const I_ICON_SIZES = {
    '3xs': 'i-icon-3xs',
    '2xs': 'i-icon-2xs',
    xs: 'i-icon-xs',
    sm: 'i-icon-sm',
    md: 'i-icon-md',
    lg: 'i-icon-lg',
    xl: 'i-icon-xl',
    '2xl': 'i-icon-2xl',
    '3xl': 'i-icon-3xl',
    '4xl': 'i-icon-4xl',
};
class IIcon {
    constructor() {
        this.icon = input.required(...(ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []));
        this.size = input('md', ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
        this.iconSize = computed(() => I_ICON_SIZES[this.size()] || 'sm', ...(ngDevMode ? [{ debugName: "iconSize" }] : /* istanbul ignore next */ []));
        this.iconClass = computed(() => {
            const iconName = this.icon();
            const iconValue = I_ICON_NAMES[iconName] || iconName;
            return `${iconValue} ${this.iconSize()}`;
        }, ...(ngDevMode ? [{ debugName: "iconClass" }] : /* istanbul ignore next */ []));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IIcon, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.18", type: IIcon, isStandalone: true, selector: "i-icon", inputs: { icon: { classPropertyName: "icon", publicName: "icon", isSignal: true, isRequired: true, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: `<i [ngClass]="iconClass()"></i>`, isInline: true, dependencies: [{ kind: "directive", type: NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IIcon, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-icon',
                    imports: [NgClass],
                    template: `<i [ngClass]="iconClass()"></i>`,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                }]
        }], propDecorators: { icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: true }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }] } });

const SIZE_PRESETS = {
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
function resolveIconSizeFromPx(px) {
    if (px <= 24)
        return 'sm';
    if (px <= 40)
        return 'md';
    if (px <= 64)
        return 'lg';
    if (px <= 96)
        return 'xl';
    if (px <= 128)
        return '2xl';
    if (px <= 160)
        return '3xl';
    return '4xl';
}
class IAvatar {
    constructor() {
        this.src = input(...(ngDevMode ? [undefined, { debugName: "src" }] : /* istanbul ignore next */ []));
        this.alt = input(...(ngDevMode ? [undefined, { debugName: "alt" }] : /* istanbul ignore next */ []));
        this.size = input(40, ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
        this.shape = input('circle', ...(ngDevMode ? [{ debugName: "shape" }] : /* istanbul ignore next */ []));
        this.fallbackSrc = input(...(ngDevMode ? [undefined, { debugName: "fallbackSrc" }] : /* istanbul ignore next */ []));
        this.className = input(...(ngDevMode ? [undefined, { debugName: "className" }] : /* istanbul ignore next */ []));
        this.hasError = false;
        this.hasFallbackError = false;
        this.baseClass = true;
        this.resolvedIconSize = computed(() => {
            const s = this.size();
            if (typeof s === 'string')
                return s;
            return resolveIconSizeFromPx(s);
        }, ...(ngDevMode ? [{ debugName: "resolvedIconSize" }] : /* istanbul ignore next */ []));
    }
    get attrShape() {
        return this.shape();
    }
    get resolvedSizePx() {
        const s = this.size();
        if (typeof s === 'number')
            return s;
        return SIZE_PRESETS[s] ?? 40;
    }
    get hostClass() {
        return this.className();
    }
    onImgError() {
        this.hasError = true;
    }
    onFallbackError() {
        this.hasFallbackError = true;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IAvatar, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IAvatar, isStandalone: true, selector: "i-avatar", inputs: { src: { classPropertyName: "src", publicName: "src", isSignal: true, isRequired: false, transformFunction: null }, alt: { classPropertyName: "alt", publicName: "alt", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, shape: { classPropertyName: "shape", publicName: "shape", isSignal: true, isRequired: false, transformFunction: null }, fallbackSrc: { classPropertyName: "fallbackSrc", publicName: "fallbackSrc", isSignal: true, isRequired: false, transformFunction: null }, className: { classPropertyName: "className", publicName: "className", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class.i-avatar": "this.baseClass", "attr.data-shape": "this.attrShape", "style.width.px": "this.resolvedSizePx", "style.height.px": "this.resolvedSizePx", "class": "this.hostClass" } }, ngImport: i0, template: `
    @if (!hasError && src()) {
      <img [alt]="alt() ?? ''" [src]="src()!" (error)="onImgError()" />
    } @else if (fallbackSrc() && !hasFallbackError) {
      <img [alt]="alt() ?? ''" [src]="fallbackSrc()!" (error)="onFallbackError()" />
    } @else {
      <i-icon icon="user" [size]="resolvedIconSize()" />
    }
  `, isInline: true, dependencies: [{ kind: "component", type: IIcon, selector: "i-icon", inputs: ["icon", "size"] }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IAvatar, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], propDecorators: { src: [{ type: i0.Input, args: [{ isSignal: true, alias: "src", required: false }] }], alt: [{ type: i0.Input, args: [{ isSignal: true, alias: "alt", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], shape: [{ type: i0.Input, args: [{ isSignal: true, alias: "shape", required: false }] }], fallbackSrc: [{ type: i0.Input, args: [{ isSignal: true, alias: "fallbackSrc", required: false }] }], className: [{ type: i0.Input, args: [{ isSignal: true, alias: "className", required: false }] }], baseClass: [{
                type: HostBinding,
                args: ['class.i-avatar']
            }], attrShape: [{
                type: HostBinding,
                args: ['attr.data-shape']
            }], resolvedSizePx: [{
                type: HostBinding,
                args: ['style.width.px']
            }, {
                type: HostBinding,
                args: ['style.height.px']
            }], hostClass: [{
                type: HostBinding,
                args: ['class']
            }] } });

class ILoading {
    constructor() {
        this.label = input('Loading..', ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
        this.light = input(false, ...(ngDevMode ? [{ debugName: "light" }] : /* istanbul ignore next */ []));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ILoading, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.18", type: ILoading, isStandalone: true, selector: "i-loading", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, light: { classPropertyName: "light", publicName: "light", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "attr.light": "light()" } }, ngImport: i0, template: `<div
      class="spinner-border spinner-border-sm"
      role="status"
      [class.light]="light()"
    ></div>
    {{ label() }}`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ILoading, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-loading',
                    imports: [],
                    template: `<div
      class="spinner-border spinner-border-sm"
      role="status"
      [class.light]="light()"
    ></div>
    {{ label() }}`,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    host: {
                        '[attr.light]': 'light()',
                    },
                }]
        }], propDecorators: { label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], light: [{ type: i0.Input, args: [{ isSignal: true, alias: "light", required: false }] }] } });

class IButton {
    constructor() {
        this.disabled = input(false, { ...(ngDevMode ? { debugName: "disabled" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
        this.loading = input(false, { ...(ngDevMode ? { debugName: "loading" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
        this.type = input('button', ...(ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []));
        this.loadingText = input('', ...(ngDevMode ? [{ debugName: "loadingText" }] : /* istanbul ignore next */ []));
        this.variant = input('primary', ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
        this.size = input('md', ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
        this.icon = input(undefined, ...(ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []));
        this.routerLink = input(undefined, ...(ngDevMode ? [{ debugName: "routerLink" }] : /* istanbul ignore next */ []));
        this.queryParams = input(undefined, ...(ngDevMode ? [{ debugName: "queryParams" }] : /* istanbul ignore next */ []));
        this.fragment = input(undefined, ...(ngDevMode ? [{ debugName: "fragment" }] : /* istanbul ignore next */ []));
        this.state = input(undefined, ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
        this.href = input(undefined, ...(ngDevMode ? [{ debugName: "href" }] : /* istanbul ignore next */ []));
        this.target = input(undefined, ...(ngDevMode ? [{ debugName: "target" }] : /* istanbul ignore next */ []));
        this.rel = input(undefined, ...(ngDevMode ? [{ debugName: "rel" }] : /* istanbul ignore next */ []));
        this.onClick = output();
        this.isDisabled = computed(() => this.disabled() || this.loading(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
        this.computedRel = computed(() => {
            const targetValue = this.target();
            const relValue = this.rel();
            if (targetValue === '_blank') {
                return relValue ?? 'noopener noreferrer';
            }
            return relValue ?? null;
        }, ...(ngDevMode ? [{ debugName: "computedRel" }] : /* istanbul ignore next */ []));
        this.mode = computed(() => {
            if (this.routerLink())
                return 'router';
            if (this.href())
                return 'anchor';
            return 'button';
        }, ...(ngDevMode ? [{ debugName: "mode" }] : /* istanbul ignore next */ []));
    }
    handleClick(event) {
        if (this.isDisabled()) {
            event.preventDefault();
            event.stopImmediatePropagation();
            return;
        }
        this.onClick.emit(event);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IButton, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IButton, isStandalone: true, selector: "i-button", inputs: { disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, loading: { classPropertyName: "loading", publicName: "loading", isSignal: true, isRequired: false, transformFunction: null }, type: { classPropertyName: "type", publicName: "type", isSignal: true, isRequired: false, transformFunction: null }, loadingText: { classPropertyName: "loadingText", publicName: "loadingText", isSignal: true, isRequired: false, transformFunction: null }, variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, icon: { classPropertyName: "icon", publicName: "icon", isSignal: true, isRequired: false, transformFunction: null }, routerLink: { classPropertyName: "routerLink", publicName: "routerLink", isSignal: true, isRequired: false, transformFunction: null }, queryParams: { classPropertyName: "queryParams", publicName: "queryParams", isSignal: true, isRequired: false, transformFunction: null }, fragment: { classPropertyName: "fragment", publicName: "fragment", isSignal: true, isRequired: false, transformFunction: null }, state: { classPropertyName: "state", publicName: "state", isSignal: true, isRequired: false, transformFunction: null }, href: { classPropertyName: "href", publicName: "href", isSignal: true, isRequired: false, transformFunction: null }, target: { classPropertyName: "target", publicName: "target", isSignal: true, isRequired: false, transformFunction: null }, rel: { classPropertyName: "rel", publicName: "rel", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onClick: "onClick" }, host: { properties: { "attr.variant": "variant()", "attr.size": "size()", "attr.aria-disabled": "isDisabled() ? \"true\" : null", "attr.aria-busy": "loading() ? \"true\" : null", "attr.data-mode": "mode()" } }, ngImport: i0, template: `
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
  `, isInline: true, dependencies: [{ kind: "directive", type: NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "component", type: ILoading, selector: "i-loading", inputs: ["label", "light"] }, { kind: "component", type: IIcon, selector: "i-icon", inputs: ["icon", "size"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IButton, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], propDecorators: { disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], loading: [{ type: i0.Input, args: [{ isSignal: true, alias: "loading", required: false }] }], type: [{ type: i0.Input, args: [{ isSignal: true, alias: "type", required: false }] }], loadingText: [{ type: i0.Input, args: [{ isSignal: true, alias: "loadingText", required: false }] }], variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: false }] }], routerLink: [{ type: i0.Input, args: [{ isSignal: true, alias: "routerLink", required: false }] }], queryParams: [{ type: i0.Input, args: [{ isSignal: true, alias: "queryParams", required: false }] }], fragment: [{ type: i0.Input, args: [{ isSignal: true, alias: "fragment", required: false }] }], state: [{ type: i0.Input, args: [{ isSignal: true, alias: "state", required: false }] }], href: [{ type: i0.Input, args: [{ isSignal: true, alias: "href", required: false }] }], target: [{ type: i0.Input, args: [{ isSignal: true, alias: "target", required: false }] }], rel: [{ type: i0.Input, args: [{ isSignal: true, alias: "rel", required: false }] }], onClick: [{ type: i0.Output, args: ["onClick"] }] } });

class ICard {
    constructor() {
        this.href = input(undefined, ...(ngDevMode ? [{ debugName: "href" }] : /* istanbul ignore next */ []));
        this.routerLink = input(undefined, ...(ngDevMode ? [{ debugName: "routerLink" }] : /* istanbul ignore next */ []));
        this.queryParams = input(undefined, ...(ngDevMode ? [{ debugName: "queryParams" }] : /* istanbul ignore next */ []));
        this.fragment = input(undefined, ...(ngDevMode ? [{ debugName: "fragment" }] : /* istanbul ignore next */ []));
        this.replaceUrl = input(false, ...(ngDevMode ? [{ debugName: "replaceUrl" }] : /* istanbul ignore next */ []));
        this.skipLocationChange = input(false, ...(ngDevMode ? [{ debugName: "skipLocationChange" }] : /* istanbul ignore next */ []));
        this.state = input(undefined, ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
        this.target = input(undefined, ...(ngDevMode ? [{ debugName: "target" }] : /* istanbul ignore next */ []));
        this.rel = input(undefined, ...(ngDevMode ? [{ debugName: "rel" }] : /* istanbul ignore next */ []));
        this.disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
        this.onClick = output();
        this.useRouterLink = computed(() => {
            if (this.disabled())
                return false;
            const link = this.routerLink();
            return link !== undefined && link !== null && link !== '';
        }, ...(ngDevMode ? [{ debugName: "useRouterLink" }] : /* istanbul ignore next */ []));
        this.relAttr = computed(() => {
            const relValue = this.rel();
            if (relValue)
                return relValue;
            const targetValue = this.target();
            if ((targetValue ?? '').toLowerCase() === '_blank')
                return 'noopener noreferrer';
            return null;
        }, ...(ngDevMode ? [{ debugName: "relAttr" }] : /* istanbul ignore next */ []));
        this.hrefAttr = computed(() => {
            if (this.disabled())
                return null;
            return this.href() ?? null;
        }, ...(ngDevMode ? [{ debugName: "hrefAttr" }] : /* istanbul ignore next */ []));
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
    handleClick(ev) {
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
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICard, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: ICard, isStandalone: true, selector: "i-card", inputs: { href: { classPropertyName: "href", publicName: "href", isSignal: true, isRequired: false, transformFunction: null }, routerLink: { classPropertyName: "routerLink", publicName: "routerLink", isSignal: true, isRequired: false, transformFunction: null }, queryParams: { classPropertyName: "queryParams", publicName: "queryParams", isSignal: true, isRequired: false, transformFunction: null }, fragment: { classPropertyName: "fragment", publicName: "fragment", isSignal: true, isRequired: false, transformFunction: null }, replaceUrl: { classPropertyName: "replaceUrl", publicName: "replaceUrl", isSignal: true, isRequired: false, transformFunction: null }, skipLocationChange: { classPropertyName: "skipLocationChange", publicName: "skipLocationChange", isSignal: true, isRequired: false, transformFunction: null }, state: { classPropertyName: "state", publicName: "state", isSignal: true, isRequired: false, transformFunction: null }, target: { classPropertyName: "target", publicName: "target", isSignal: true, isRequired: false, transformFunction: null }, rel: { classPropertyName: "rel", publicName: "rel", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onClick: "onClick" }, ngImport: i0, template: `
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
  `, isInline: true, dependencies: [{ kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "directive", type: NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICard, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], ctorParameters: () => [], propDecorators: { href: [{ type: i0.Input, args: [{ isSignal: true, alias: "href", required: false }] }], routerLink: [{ type: i0.Input, args: [{ isSignal: true, alias: "routerLink", required: false }] }], queryParams: [{ type: i0.Input, args: [{ isSignal: true, alias: "queryParams", required: false }] }], fragment: [{ type: i0.Input, args: [{ isSignal: true, alias: "fragment", required: false }] }], replaceUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "replaceUrl", required: false }] }], skipLocationChange: [{ type: i0.Input, args: [{ isSignal: true, alias: "skipLocationChange", required: false }] }], state: [{ type: i0.Input, args: [{ isSignal: true, alias: "state", required: false }] }], target: [{ type: i0.Input, args: [{ isSignal: true, alias: "target", required: false }] }], rel: [{ type: i0.Input, args: [{ isSignal: true, alias: "rel", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], onClick: [{ type: i0.Output, args: ["onClick"] }] } });
class ICardImage {
    constructor() {
        this.src = input.required(...(ngDevMode ? [{ debugName: "src" }] : /* istanbul ignore next */ []));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICardImage, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.18", type: ICardImage, isStandalone: true, selector: "i-card-image", inputs: { src: { classPropertyName: "src", publicName: "src", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: `<img alt="card-image" [src]="src()" />`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICardImage, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-card-image',
                    imports: [],
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    template: `<img alt="card-image" [src]="src()" />`,
                }]
        }], propDecorators: { src: [{ type: i0.Input, args: [{ isSignal: true, alias: "src", required: true }] }] } });
class ICardBody {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICardBody, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: ICardBody, isStandalone: true, selector: "i-card-body", ngImport: i0, template: `<ng-content />`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICardBody, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-card-body',
                    imports: [],
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    template: `<ng-content />`,
                }]
        }] });
class ICardFooter {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICardFooter, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: ICardFooter, isStandalone: true, selector: "i-card-footer", ngImport: i0, template: `<ng-content />`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICardFooter, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-card-footer',
                    imports: [],
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    template: `<ng-content />`,
                }]
        }] });
class ICardModule {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICardModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "21.2.18", ngImport: i0, type: ICardModule, imports: [ICard, ICardBody, ICardFooter, ICardImage], exports: [ICard, ICardBody, ICardFooter, ICardImage] }); }
    static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICardModule }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICardModule, decorators: [{
            type: NgModule,
            args: [{
                    imports: [ICard, ICardBody, ICardFooter, ICardImage],
                    exports: [ICard, ICardBody, ICardFooter, ICardImage],
                }]
        }] });

function coerceBool(v) {
    return v !== null && v !== undefined && `${v}` !== 'false';
}
function escapeHtml(s) {
    return (s ?? '')
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;');
}
function getExtFromPath(path) {
    const clean = ((path ?? '') || '').split('?')[0]?.split('#')[0] ?? '';
    const file = clean.split('/').pop() ?? '';
    const idx = file.lastIndexOf('.');
    return idx >= 0 ? file.slice(idx + 1).toLowerCase() : '';
}
function languageFromExt(ext) {
    switch ((ext || '').toLowerCase()) {
        case 'ts':
            return 'typescript';
        case 'tsx':
            return 'tsx';
        case 'js':
        case 'mjs':
        case 'cjs':
            return 'javascript';
        case 'jsx':
            return 'jsx';
        case 'json':
            return 'json';
        case 'html':
        case 'htm':
            return 'html';
        case 'css':
            return 'css';
        case 'scss':
            return 'scss';
        case 'yml':
        case 'yaml':
            return 'yaml';
        case 'md':
            return 'markdown';
        case 'sql':
            return 'sql';
        case 'sh':
        case 'bash':
            return 'bash';
        case 'txt':
            return 'text';
        default:
            return 'text';
    }
}
function parseHeight(v) {
    if (v === null || v === undefined) {
        return null;
    }
    const s = String(v).trim().toLowerCase();
    if (s === '' || s === 'wrap' || s === 'auto') {
        return null;
    }
    if (s.endsWith('px')) {
        const n = Number(s.slice(0, -2).trim());
        return Number.isFinite(n) && n > 0 ? n : null;
    }
    const n = Number(s);
    return Number.isFinite(n) && n > 0 ? n : null;
}
function isAbsoluteUrl(path) {
    return /^https?:\/\//i.test(path) || /^\/\//.test(path);
}
function resolveFileUrl(file) {
    const f = (file ?? '').trim();
    if (!f) {
        return f;
    }
    if (isAbsoluteUrl(f) || f.startsWith('/')) {
        return f;
    }
    const base = import.meta.url;
    return new URL(f.replace(/^\.\//, ''), base).toString();
}
function normalizeHljsLanguage(lang) {
    if (lang === 'html') {
        return 'xml';
    }
    return lang;
}
class ICodeViewer {
    // ===== Constructor with Effects =====
    constructor() {
        this.cdr = inject(ChangeDetectorRef);
        this.http = inject(HttpClient);
        this.projectedTpl = viewChild.required('projected');
        // ===== Inputs =====
        this.language = input(null, ...(ngDevMode ? [{ debugName: "language" }] : /* istanbul ignore next */ []));
        this.file = input('', ...(ngDevMode ? [{ debugName: "file" }] : /* istanbul ignore next */ []));
        this.code = input('', ...(ngDevMode ? [{ debugName: "code" }] : /* istanbul ignore next */ []));
        this.wrap = input(false, { ...(ngDevMode ? { debugName: "wrap" } : /* istanbul ignore next */ {}), transform: coerceBool });
        this.compact = input(false, { ...(ngDevMode ? { debugName: "compact" } : /* istanbul ignore next */ {}), transform: coerceBool });
        this.lineNumbers = input(false, { ...(ngDevMode ? { debugName: "lineNumbers" } : /* istanbul ignore next */ {}), transform: coerceBool });
        /** overlay controls */
        this.overlay = input(true, { ...(ngDevMode ? { debugName: "overlay" } : /* istanbul ignore next */ {}), transform: coerceBool });
        this.showFileType = input(true, { ...(ngDevMode ? { debugName: "showFileType" } : /* istanbul ignore next */ {}), transform: coerceBool });
        this.copy = input(true, { ...(ngDevMode ? { debugName: "copy" } : /* istanbul ignore next */ {}), transform: coerceBool });
        this.scroll = input(false, { ...(ngDevMode ? { debugName: "scroll" } : /* istanbul ignore next */ {}), transform: coerceBool });
        this.height = input('wrap', ...(ngDevMode ? [{ debugName: "height" }] : /* istanbul ignore next */ []));
        this.highlighter = input('auto', ...(ngDevMode ? [{ debugName: "highlighter" }] : /* istanbul ignore next */ []));
        // ✅ standardize to on*
        this.onFileLoaded = output();
        // ===== Internal State =====
        this._internalCode = signal('', ...(ngDevMode ? [{ debugName: "_internalCode" }] : /* istanbul ignore next */ []));
        this._fileLanguage = signal('text', ...(ngDevMode ? [{ debugName: "_fileLanguage" }] : /* istanbul ignore next */ []));
        this.loading = signal(false, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
        this.error = signal('', ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
        this.renderedHtml = signal('', ...(ngDevMode ? [{ debugName: "renderedHtml" }] : /* istanbul ignore next */ []));
        this.copied = signal(false, ...(ngDevMode ? [{ debugName: "copied" }] : /* istanbul ignore next */ []));
        this.lineNumberList = signal([], ...(ngDevMode ? [{ debugName: "lineNumberList" }] : /* istanbul ignore next */ []));
        this.requestSeq = 0;
        this.hljsPromise = null;
        this.hljs = null;
        // ===== Computed Signals =====
        this.heightPx = computed(() => parseHeight(this.height()), ...(ngDevMode ? [{ debugName: "heightPx" }] : /* istanbul ignore next */ []));
        this.scrollEffective = computed(() => {
            const h = this.heightPx();
            return this.scroll() || h !== null;
        }, ...(ngDevMode ? [{ debugName: "scrollEffective" }] : /* istanbul ignore next */ []));
        this.showOverlay = computed(() => this.overlay() && (this.showFileType() || this.copy()), ...(ngDevMode ? [{ debugName: "showOverlay" }] : /* istanbul ignore next */ []));
        this.effectiveLanguage = computed(() => {
            const langOverride = this.language();
            if (langOverride) {
                const s = (langOverride ?? '').trim();
                return s ? s : 'text';
            }
            const fileValue = this.file();
            if (fileValue && (fileValue ?? '').trim()) {
                return this._fileLanguage();
            }
            return 'text';
        }, ...(ngDevMode ? [{ debugName: "effectiveLanguage" }] : /* istanbul ignore next */ []));
        this.fileTypeLabel = computed(() => {
            const l = (this.effectiveLanguage() || 'text').toUpperCase();
            return l === 'TEXT' ? 'CODE' : l;
        }, ...(ngDevMode ? [{ debugName: "fileTypeLabel" }] : /* istanbul ignore next */ []));
        // Effect: Handle language changes
        effect(() => {
            this.language(); // Track dependency
            this.recompute();
        });
        // Effect: Handle file changes
        effect(() => {
            const fileValue = this.file();
            const next = (fileValue ?? '').trim();
            if (next) {
                this.loadFile(next);
            }
            else {
                this.loading.set(false);
                this.error.set('');
                this.recompute();
            }
        });
        // Effect: Handle code changes
        effect(() => {
            const codeValue = this.code();
            this._internalCode.set(codeValue ?? '');
            this.recompute();
        });
        // Effect: Handle height changes
        effect(() => {
            this.height();
            this.cdr.markForCheck();
        });
    }
    // ===== Core =====
    recompute() {
        let codeToRender = this._internalCode();
        const fileValue = (this.file() ?? '').trim();
        if (!codeToRender && !fileValue) {
            const projected = this.readProjectedContent();
            if (projected) {
                codeToRender = projected;
                this._internalCode.set(projected);
            }
        }
        if (this.lineNumbers()) {
            const lines = this.countLines(codeToRender);
            this.lineNumberList.set(Array.from({ length: lines }, (_, i) => i + 1));
        }
        else {
            this.lineNumberList.set([]);
        }
        this.renderedHtml.set(this.renderToHtmlSync(codeToRender, this.effectiveLanguage()));
        this.cdr.markForCheck();
        this.maybeHighlightAsync();
    }
    countLines(text) {
        if (!text) {
            return 1;
        }
        return text.split('\n').length;
    }
    readProjectedContent() {
        const tpl = this.projectedTpl();
        if (!tpl)
            return '';
        const host = document.createElement('div');
        const view = tpl.createEmbeddedView({});
        view.detectChanges();
        view.rootNodes.forEach((n) => {
            if (typeof n === 'string') {
                host.append(n);
            }
            else if (n?.textContent) {
                host.append(n.textContent);
            }
        });
        view.destroy();
        return host.textContent?.trim() ?? '';
    }
    shouldUseHljs() {
        const h = this.highlighter();
        return h === 'hljs' || h === 'auto';
    }
    renderToHtmlSync(raw, language) {
        const text = raw ?? '';
        if (!text) {
            return '';
        }
        if (this.highlighter() === 'none') {
            return escapeHtml(text);
        }
        if (this.shouldUseHljs() && this.hljs) {
            return this.highlightWithHljs(text, language);
        }
        return escapeHtml(text);
    }
    async maybeHighlightAsync() {
        if (!this.shouldUseHljs()) {
            return;
        }
        const codeValue = this._internalCode();
        if (!codeValue) {
            return;
        }
        if (!this.hljs) {
            await this.loadHljsIfNeeded();
            if (!this.hljs) {
                return;
            }
        }
        this.renderedHtml.set(this.highlightWithHljs(codeValue, this.effectiveLanguage()));
        this.cdr.markForCheck();
    }
    highlightWithHljs(text, language) {
        try {
            const hljs = this.hljs;
            const lang = normalizeHljsLanguage(language);
            if (lang && hljs.getLanguage?.(lang)) {
                return hljs.highlight(text, { language: lang }).value;
            }
            return hljs.highlightAuto(text).value;
        }
        catch {
            return escapeHtml(text);
        }
    }
    async loadHljsIfNeeded() {
        if (this.hljs) {
            return;
        }
        const w = globalThis;
        if (w?.hljs?.highlight && w?.hljs?.highlightAuto) {
            this.hljs = w.hljs;
            return;
        }
        if (!this.hljsPromise) {
            this.hljsPromise = import('highlight.js').then((m) => m.default ?? m).catch(() => null);
        }
        const loaded = await this.hljsPromise;
        if (loaded?.highlight && loaded?.highlightAuto) {
            this.hljs = loaded;
        }
    }
    async loadFile(path) {
        const seq = ++this.requestSeq;
        this.loading.set(true);
        this.error.set('');
        this.cdr.markForCheck();
        this._fileLanguage.set(languageFromExt(getExtFromPath(path)));
        try {
            const url = resolveFileUrl(path);
            const content = await firstValueFrom(this.http.get(url, { responseType: 'text' }));
            if (seq !== this.requestSeq) {
                return;
            }
            this._internalCode.set(content ?? '');
            this.loading.set(false);
            this.error.set('');
            this.recompute();
            // ✅ standardize to on*
            this.onFileLoaded.emit({ file: url, language: this.effectiveLanguage() });
        }
        catch {
            if (seq !== this.requestSeq) {
                return;
            }
            this.loading.set(false);
            this.error.set(`Failed to load: ${path}`);
            this.recompute();
        }
    }
    async onCopy() {
        const text = this._internalCode() ?? '';
        if (!text || this.loading()) {
            return;
        }
        const done = () => {
            this.copied.set(true);
            this.cdr.markForCheck();
            setTimeout(() => {
                this.copied.set(false);
                this.cdr.markForCheck();
            }, 1200);
        };
        try {
            if (navigator?.clipboard?.writeText) {
                await navigator.clipboard.writeText(text);
                done();
                return;
            }
        }
        catch {
            // fallback below
        }
        try {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.left = '-9999px';
            ta.style.top = '0';
            document.body.appendChild(ta);
            ta.focus();
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
            done();
        }
        catch {
            // ignore
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICodeViewer, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: ICodeViewer, isStandalone: true, selector: "i-code-viewer", inputs: { language: { classPropertyName: "language", publicName: "language", isSignal: true, isRequired: false, transformFunction: null }, file: { classPropertyName: "file", publicName: "file", isSignal: true, isRequired: false, transformFunction: null }, code: { classPropertyName: "code", publicName: "code", isSignal: true, isRequired: false, transformFunction: null }, wrap: { classPropertyName: "wrap", publicName: "wrap", isSignal: true, isRequired: false, transformFunction: null }, compact: { classPropertyName: "compact", publicName: "compact", isSignal: true, isRequired: false, transformFunction: null }, lineNumbers: { classPropertyName: "lineNumbers", publicName: "lineNumbers", isSignal: true, isRequired: false, transformFunction: null }, overlay: { classPropertyName: "overlay", publicName: "overlay", isSignal: true, isRequired: false, transformFunction: null }, showFileType: { classPropertyName: "showFileType", publicName: "showFileType", isSignal: true, isRequired: false, transformFunction: null }, copy: { classPropertyName: "copy", publicName: "copy", isSignal: true, isRequired: false, transformFunction: null }, scroll: { classPropertyName: "scroll", publicName: "scroll", isSignal: true, isRequired: false, transformFunction: null }, height: { classPropertyName: "height", publicName: "height", isSignal: true, isRequired: false, transformFunction: null }, highlighter: { classPropertyName: "highlighter", publicName: "highlighter", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onFileLoaded: "onFileLoaded" }, viewQueries: [{ propertyName: "projectedTpl", first: true, predicate: ["projected"], descendants: true, isSignal: true }], ngImport: i0, template: `
    <ng-template #projected>
      <ng-content />
    </ng-template>

    <div class="i-code-viewer" [class.compact]="compact()" [class.wrap]="wrap()">
      @if (loading()) {
        <div class="i-code-viewer-loading">Loading…</div>
      }
      @if (error()) {
        <div class="i-code-viewer-error">{{ error() }}</div>
      }

      <div
        class="i-code-viewer-scroll"
        [class.has-overlay]="showOverlay()"
        [class.scroll]="scrollEffective()"
        [class.scroll-y]="scrollEffective()"
        [style.height.px]="heightPx()"
      >
        @if (showOverlay()) {
          <div class="i-code-viewer-overlay hljs">
            @if (showFileType()) {
              <span class="i-code-viewer-filetype">{{ fileTypeLabel() }}</span>
            }
            @if (copy()) {
              <i-button
                class="i-code-viewer-copy"
                size="xs"
                variant="outline"
                [disabled]="loading()"
                (onClick)="onCopy()"
              >
                {{ copied() ? 'Copied' : 'Copy' }}
              </i-button>
            }
          </div>
        }

        <!-- content row -->
        <div class="i-code-viewer-content hljs scroll scroll-y">
          @if (lineNumbers()) {
            <div aria-hidden="true" class="i-code-viewer-gutter">
              @for (n of lineNumberList(); track n) {
                <div class="i-code-viewer-line">{{ n }}</div>
              }
            </div>
          }

          <pre class="i-code-viewer-pre">
            <code
              class="i-code-viewer-code hljs"
              [attr.data-language]="effectiveLanguage()"
              [innerHTML]="renderedHtml()"
            ></code>
          </pre>
        </div>
      </div>
    </div>
  `, isInline: true, dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "component", type: IButton, selector: "i-button", inputs: ["disabled", "loading", "type", "loadingText", "variant", "size", "icon", "routerLink", "queryParams", "fragment", "state", "href", "target", "rel"], outputs: ["onClick"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICodeViewer, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-code-viewer',
                    standalone: true,
                    imports: [CommonModule, IButton],
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    template: `
    <ng-template #projected>
      <ng-content />
    </ng-template>

    <div class="i-code-viewer" [class.compact]="compact()" [class.wrap]="wrap()">
      @if (loading()) {
        <div class="i-code-viewer-loading">Loading…</div>
      }
      @if (error()) {
        <div class="i-code-viewer-error">{{ error() }}</div>
      }

      <div
        class="i-code-viewer-scroll"
        [class.has-overlay]="showOverlay()"
        [class.scroll]="scrollEffective()"
        [class.scroll-y]="scrollEffective()"
        [style.height.px]="heightPx()"
      >
        @if (showOverlay()) {
          <div class="i-code-viewer-overlay hljs">
            @if (showFileType()) {
              <span class="i-code-viewer-filetype">{{ fileTypeLabel() }}</span>
            }
            @if (copy()) {
              <i-button
                class="i-code-viewer-copy"
                size="xs"
                variant="outline"
                [disabled]="loading()"
                (onClick)="onCopy()"
              >
                {{ copied() ? 'Copied' : 'Copy' }}
              </i-button>
            }
          </div>
        }

        <!-- content row -->
        <div class="i-code-viewer-content hljs scroll scroll-y">
          @if (lineNumbers()) {
            <div aria-hidden="true" class="i-code-viewer-gutter">
              @for (n of lineNumberList(); track n) {
                <div class="i-code-viewer-line">{{ n }}</div>
              }
            </div>
          }

          <pre class="i-code-viewer-pre">
            <code
              class="i-code-viewer-code hljs"
              [attr.data-language]="effectiveLanguage()"
              [innerHTML]="renderedHtml()"
            ></code>
          </pre>
        </div>
      </div>
    </div>
  `,
                }]
        }], ctorParameters: () => [], propDecorators: { projectedTpl: [{ type: i0.ViewChild, args: ['projected', { isSignal: true }] }], language: [{ type: i0.Input, args: [{ isSignal: true, alias: "language", required: false }] }], file: [{ type: i0.Input, args: [{ isSignal: true, alias: "file", required: false }] }], code: [{ type: i0.Input, args: [{ isSignal: true, alias: "code", required: false }] }], wrap: [{ type: i0.Input, args: [{ isSignal: true, alias: "wrap", required: false }] }], compact: [{ type: i0.Input, args: [{ isSignal: true, alias: "compact", required: false }] }], lineNumbers: [{ type: i0.Input, args: [{ isSignal: true, alias: "lineNumbers", required: false }] }], overlay: [{ type: i0.Input, args: [{ isSignal: true, alias: "overlay", required: false }] }], showFileType: [{ type: i0.Input, args: [{ isSignal: true, alias: "showFileType", required: false }] }], copy: [{ type: i0.Input, args: [{ isSignal: true, alias: "copy", required: false }] }], scroll: [{ type: i0.Input, args: [{ isSignal: true, alias: "scroll", required: false }] }], height: [{ type: i0.Input, args: [{ isSignal: true, alias: "height", required: false }] }], highlighter: [{ type: i0.Input, args: [{ isSignal: true, alias: "highlighter", required: false }] }], onFileLoaded: [{ type: i0.Output, args: ["onFileLoaded"] }] } });
class ICodeViewerModule {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICodeViewerModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "21.2.18", ngImport: i0, type: ICodeViewerModule, imports: [ICodeViewer], exports: [ICodeViewer] }); }
    static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICodeViewerModule, imports: [ICodeViewer] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ICodeViewerModule, decorators: [{
            type: NgModule,
            args: [{
                    imports: [ICodeViewer],
                    exports: [ICodeViewer],
                }]
        }] });

const DEFAULT_ERROR_FACTORIES = {
    required: ({ label }) => `${label || 'This field'} is required.`,
    requiredTrue: ({ label }) => `Please confirm ${label || 'this field'}.`,
    minlength: ({ label, error }) => `${label || 'This field'} must be at least ${error?.['requiredLength']} characters (currently ${error?.['actualLength']}).`,
    maxlength: ({ label, error }) => `${label || 'This field'} must be at most ${error?.['requiredLength']} characters (currently ${error?.['actualLength']}).`,
    pattern: ({ label }) => `${label || 'This field'} format is invalid.`,
    email: ({ label }) => `Please enter a valid ${label || 'email'}.`,
    min: ({ label, error }) => `${label || 'This field'} must be ≥ ${error?.['min']}.`,
    max: ({ label, error }) => `${label || 'This field'} must be ≤ ${error?.['max']}.`
};
function resolveControlErrorMessage(ngControl, label, errorMessage, extraFactories = {}) {
    const control = ngControl?.control ?? null;
    const errors = control?.errors ?? null;
    if (!errors) {
        return null;
    }
    const keys = Object.keys(errors);
    if (!keys.length) {
        return null;
    }
    const key = keys[0];
    const err = errors[key];
    const trimmedLabel = (label ?? '').trim();
    const ctx = {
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
function isControlRequired(ngControl, errorMessage) {
    const control = ngControl?.control ?? null;
    const hasCustomRequired = !!errorMessage?.['required'];
    if (!control) {
        return hasCustomRequired;
    }
    let hasRequired = false;
    const controlWithHasValidator = control;
    if (typeof controlWithHasValidator.hasValidator === 'function') {
        hasRequired = controlWithHasValidator.hasValidator(Validators.required);
    }
    else if (control.validator) {
        const res = control.validator({});
        hasRequired = !!res?.['required'];
    }
    return hasRequired || hasCustomRequired;
}
function interpolate(tpl, ctx) {
    const map = {
        label: ctx.label || 'This field',
        requiredLength: ctx.error?.['requiredLength'],
        actualLength: ctx.error?.['actualLength'],
        min: ctx.error?.['min'],
        max: ctx.error?.['max'],
        ...ctx.error
    };
    return tpl.replace(/\{(\w+)\}/g, (_match, key) => (map[key] != null ? String(map[key]) : `{${key}}`));
}

class IInputAddon {
    constructor() {
        this.addon = input.required(...(ngDevMode ? [{ debugName: "addon" }] : /* istanbul ignore next */ []));
        this.addonKind = computed(() => (this.addon()?.type ?? '') + '', ...(ngDevMode ? [{ debugName: "addonKind" }] : /* istanbul ignore next */ []));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IInputAddon, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IInputAddon, isStandalone: true, selector: "i-input-addon", inputs: { addon: { classPropertyName: "addon", publicName: "addon", isSignal: true, isRequired: true, transformFunction: null } }, host: { properties: { "attr.kind": "addonKind()" } }, ngImport: i0, template: `
    @if (!addon() || addon()?.visible === false) {
    } @else if (addon()!.type === 'button') {
      <i-button
        size="xs"
        type="button"
        [icon]="$any(addon()!).icon"
        [variant]="$any(addon()!).variant ?? 'primary'"
        (onClick)="$any(addon()!).onClick ? $any(addon()!).onClick() : null" />
    } @else if (addon()!.type === 'link') {
      <a
        class="i-btn i-btn-xs"
        target="_blank"
        [attr.variant]="$any(addon()!).variant ?? 'primary'"
        [href]="$any(addon()!).href">
        <i-icon size="xs" [icon]="$any(addon()!).icon" />
      </a>
    } @else if (addon()!.type === 'icon') {
      <i-icon size="sm" [icon]="$any(addon()!).icon" />
    } @else if (addon()!.type === 'loading') {
      <i-loading label="" />
    } @else {
      <span>{{ $any(addon()!).text }}</span>
    }
  `, isInline: true, dependencies: [{ kind: "component", type: IButton, selector: "i-button", inputs: ["disabled", "loading", "type", "loadingText", "variant", "size", "icon", "routerLink", "queryParams", "fragment", "state", "href", "target", "rel"], outputs: ["onClick"] }, { kind: "component", type: IIcon, selector: "i-icon", inputs: ["icon", "size"] }, { kind: "component", type: ILoading, selector: "i-loading", inputs: ["label", "light"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IInputAddon, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-input-addon',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [IButton, IIcon, ILoading],
                    host: {
                        '[attr.kind]': 'addonKind()'
                    },
                    template: `
    @if (!addon() || addon()?.visible === false) {
    } @else if (addon()!.type === 'button') {
      <i-button
        size="xs"
        type="button"
        [icon]="$any(addon()!).icon"
        [variant]="$any(addon()!).variant ?? 'primary'"
        (onClick)="$any(addon()!).onClick ? $any(addon()!).onClick() : null" />
    } @else if (addon()!.type === 'link') {
      <a
        class="i-btn i-btn-xs"
        target="_blank"
        [attr.variant]="$any(addon()!).variant ?? 'primary'"
        [href]="$any(addon()!).href">
        <i-icon size="xs" [icon]="$any(addon()!).icon" />
      </a>
    } @else if (addon()!.type === 'icon') {
      <i-icon size="sm" [icon]="$any(addon()!).icon" />
    } @else if (addon()!.type === 'loading') {
      <i-loading label="" />
    } @else {
      <span>{{ $any(addon()!).text }}</span>
    }
  `
                }]
        }], propDecorators: { addon: [{ type: i0.Input, args: [{ isSignal: true, alias: "addon", required: true }] }] } });
class IInputMaskDirective {
    constructor() {
        this.mask = input(undefined, { ...(ngDevMode ? { debugName: "mask" } : /* istanbul ignore next */ {}), alias: 'iInputMask' });
        this.autoDefault = input(true, ...(ngDevMode ? [{ debugName: "autoDefault" }] : /* istanbul ignore next */ []));
        this._defaultApplied = false;
        this.elRef = inject((ElementRef));
        effect(() => {
            const currentMask = this.mask();
            if (currentMask) {
                this.applyInitialDefaultIfNeeded();
            }
        });
    }
    get nativeInput() {
        const host = this.elRef.nativeElement;
        if (host instanceof HTMLInputElement || host instanceof HTMLTextAreaElement) {
            return host;
        }
        const found = host.querySelector('input, textarea');
        if (found instanceof HTMLInputElement || found instanceof HTMLTextAreaElement) {
            return found;
        }
        return null;
    }
    get hasMask() {
        const el = this.nativeInput;
        return !!this.mask() && !!el && !el.readOnly && !el.disabled;
    }
    safeSetSelectionRange(el, start, end) {
        try {
            if (typeof el.setSelectionRange === 'function') {
                el.setSelectionRange(start, end);
            }
        }
        catch { }
    }
    dispatchInputEvent() {
        const el = this.nativeInput;
        if (!el)
            return;
        const ev = new Event('input', { bubbles: true });
        el.dispatchEvent(ev);
    }
    computeDefaultForMask() {
        const mask = this.mask();
        if (!mask) {
            return null;
        }
        const now = new Date();
        if (mask.type === 'date') {
            const fmt = mask.format || 'dd/MM/yyyy';
            return formatDate(now, fmt, 'en');
        }
        if (mask.type === 'time') {
            const fmt = mask.format || 'HH:mm';
            return formatDate(now, fmt, 'en');
        }
        return null;
    }
    applyInitialDefaultIfNeeded() {
        if (!this.mask())
            return;
        if (!this.autoDefault())
            return;
        const el = this.nativeInput;
        if (!el)
            return;
        if (this._defaultApplied)
            return;
        if (el.value && el.value.trim().length > 0)
            return;
        const def = this.computeDefaultForMask();
        if (def === null)
            return;
        this._defaultApplied = true;
        el.value = def;
        this.dispatchInputEvent();
    }
    isControlKey(event) {
        const key = event.key;
        const controlKeys = [
            'Backspace',
            'Delete',
            'ArrowLeft',
            'ArrowRight',
            'ArrowUp',
            'ArrowDown',
            'Tab',
            'Home',
            'End',
            'Enter',
            'Escape'
        ];
        if (controlKeys.includes(key))
            return true;
        if (event.ctrlKey || event.metaKey || event.altKey)
            return true;
        return false;
    }
    daysInMonth(year, month1Based) {
        return new Date(year, month1Based, 0).getDate();
    }
    splitDateFormat(format) {
        const tokens = [];
        const seps = [];
        let currentSep = '';
        let i = 0;
        const isTokenChar = (c) => c === 'd' || c === 'M' || c === 'y';
        while (i < format.length) {
            const c = format[i];
            if (!c)
                break;
            if (!isTokenChar(c)) {
                currentSep += c;
                i++;
                continue;
            }
            seps.push(currentSep);
            currentSep = '';
            const ch = c;
            let token = ch;
            let j = i + 1;
            while (j < format.length) {
                const nextChar = format[j];
                if (!nextChar || nextChar !== ch)
                    break;
                token += nextChar;
                j++;
            }
            tokens.push(token);
            i = j;
        }
        seps.push(currentSep);
        return { tokens, seps };
    }
    getDateSegments(value, format) {
        const { tokens, seps } = this.splitDateFormat(format);
        const segments = [];
        let pos = 0;
        if (seps[0]) {
            const s0 = seps[0];
            if (value.startsWith(s0))
                pos += s0.length;
        }
        for (let i = 0; i < tokens.length; i++) {
            const tok = tokens[i];
            if (!tok)
                continue;
            const ch = tok[0];
            if (!ch)
                continue;
            const kind = ch === 'd' ? 'day' : ch === 'M' ? 'month' : 'year';
            const start = pos;
            let end = pos;
            while (end < value.length) {
                const char = value[end];
                if (!char || !/\d/.test(char))
                    break;
                end++;
            }
            const raw = value.slice(start, end);
            segments.push({ kind, start, end, raw });
            pos = end;
            const sep = seps[i + 1] ?? '';
            if (sep && value.substr(pos, sep.length) === sep) {
                pos += sep.length;
            }
        }
        return segments;
    }
    formatDateFromParts(day, month, year, format) {
        const { tokens, seps } = this.splitDateFormat(format);
        let result = seps[0] ?? '';
        for (let i = 0; i < tokens.length; i++) {
            const tok = tokens[i];
            if (!tok)
                continue;
            const ch = tok[0];
            if (!ch)
                continue;
            const len = tok.length;
            if (ch === 'd') {
                result += String(day).padStart(len, '0');
            }
            else if (ch === 'M') {
                result += String(month).padStart(len, '0');
            }
            else {
                let s = String(year);
                if (s.length < len)
                    s = s.padStart(len, '0');
                else if (s.length > len)
                    s = s.slice(-len);
                result += s;
            }
            if (i < tokens.length - 1)
                result += seps[i + 1] ?? '';
        }
        return result;
    }
    normalizeDateValue(value, format) {
        if (!value)
            return value;
        const segments = this.getDateSegments(value, format);
        if (!segments.length)
            return value;
        let day = 1;
        let month = 1;
        let year = 2000;
        for (const seg of segments) {
            const n = seg.raw ? Number(seg.raw) : NaN;
            if (Number.isNaN(n))
                continue;
            if (seg.kind === 'day')
                day = n;
            else if (seg.kind === 'month')
                month = n;
            else
                year = n;
        }
        if (month < 1)
            month = 1;
        if (month > 12)
            month = 12;
        const maxDay = this.daysInMonth(year > 0 ? year : 2000, month);
        if (day < 1)
            day = 1;
        if (day > maxDay)
            day = maxDay;
        return this.formatDateFromParts(day, month, year, format);
    }
    applyDateMaskDigitsOnly(digits, format) {
        const { tokens, seps } = this.splitDateFormat(format);
        if (!tokens.length)
            return digits;
        const firstSep = seps[1] ?? '';
        const secondSep = seps[2] ?? '';
        if (digits.length <= 2) {
            if (digits.length === 2 && firstSep)
                return digits + firstSep;
            return digits;
        }
        if (digits.length <= 4) {
            const dRaw = digits.slice(0, 2);
            const mRaw = digits.slice(2);
            let res = dRaw;
            if (firstSep)
                res += firstSep;
            if (mRaw.length) {
                res += mRaw;
                if (mRaw.length === 2 && secondSep)
                    res += secondSep;
            }
            return res;
        }
        const dStr = digits.slice(0, 2);
        const mStr = digits.slice(2, 4);
        const yStr = digits.slice(4, 8);
        let day = Number(dStr || '1');
        let month = Number(mStr || '1');
        const year = Number(yStr || '2000');
        if (month < 1)
            month = 1;
        if (month > 12)
            month = 12;
        const maxDay = this.daysInMonth(year > 0 ? year : 2000, month);
        if (day < 1)
            day = 1;
        if (day > maxDay)
            day = maxDay;
        return this.formatDateFromParts(day, month, year, format);
    }
    applyDateMask(raw, format) {
        if (!raw)
            return '';
        const hasSeparator = /[^0-9]/.test(raw);
        const { tokens, seps } = this.splitDateFormat(format);
        if (!tokens.length)
            return raw.replace(/\D/g, '');
        if (!hasSeparator) {
            const digits = raw.replace(/\D/g, '');
            if (!digits)
                return '';
            return this.applyDateMaskDigitsOnly(digits, format);
        }
        const rawSegs = raw.split(/[^0-9]/);
        const rawSeps = raw.match(/[^0-9]+/g) ?? [];
        const parts = [];
        for (let i = 0; i < tokens.length; i++) {
            const tok = tokens[i];
            if (!tok)
                continue;
            const ch = tok[0];
            if (!ch)
                continue;
            const len = tok.length;
            const rawSeg = (rawSegs[i] ?? '').replace(/\D/g, '');
            const kind = ch === 'd' ? 'day' : ch === 'M' ? 'month' : 'year';
            const closed = rawSeg.length >= len;
            parts.push({ kind, raw: rawSeg.slice(0, len), len, closed, out: '' });
        }
        const dayPart = parts.find((p) => p.kind === 'day');
        const monthPart = parts.find((p) => p.kind === 'month');
        const yearPart = parts.find((p) => p.kind === 'year');
        let monthNumForClamp = null;
        if (monthPart && monthPart.closed && monthPart.raw) {
            let m = Number(monthPart.raw);
            if (m < 1)
                m = 1;
            if (m > 12)
                m = 12;
            monthNumForClamp = m;
        }
        let yearForCalc = 2000;
        if (yearPart && yearPart.closed && yearPart.raw) {
            const y = Number(yearPart.raw);
            yearForCalc = y > 0 ? y : 2000;
        }
        if (monthPart) {
            if (monthPart.closed && monthPart.raw) {
                let m = monthNumForClamp ?? Number(monthPart.raw);
                if (m < 1)
                    m = 1;
                if (m > 12)
                    m = 12;
                monthPart.out = String(m).padStart(monthPart.len, '0');
                monthNumForClamp = m;
            }
            else {
                monthPart.out = monthPart.raw;
            }
        }
        if (dayPart) {
            if (dayPart.closed && dayPart.raw) {
                let d = Number(dayPart.raw);
                const monthForDay = monthNumForClamp !== null ? monthNumForClamp : 1;
                const maxDay = this.daysInMonth(yearForCalc, monthForDay);
                if (d < 1)
                    d = 1;
                if (d > maxDay)
                    d = maxDay;
                dayPart.out = String(d).padStart(dayPart.len, '0');
            }
            else {
                dayPart.out = dayPart.raw;
            }
        }
        if (yearPart) {
            yearPart.out = yearPart.raw;
        }
        const outSegs = parts.map((p) => p.out);
        const hasDigits = parts.map((p) => p.raw.length > 0);
        let result = seps[0] ?? '';
        for (let i = 0; i < parts.length; i++) {
            result += outSegs[i] ?? '';
            if (i < parts.length - 1) {
                const sepFmt = seps[i + 1] ?? '';
                const hadRawSep = i < rawSeps.length;
                const part = parts[i];
                if (!part)
                    continue;
                const segClosed = part.closed;
                const nextHasDigits = hasDigits[i + 1];
                if (sepFmt && (hadRawSep || segClosed || nextHasDigits)) {
                    result += sepFmt;
                }
            }
        }
        return result.replace(/[^0-9]+$/, (sep) => {
            const prefix = result.slice(0, -sep.length);
            return /\d/.test(prefix) ? sep : '';
        });
    }
    adjustDateSegmentByArrow(key) {
        const mask = this.mask();
        if (!mask || mask.type !== 'date' || !mask.format)
            return;
        const el = this.nativeInput;
        if (!el)
            return;
        const format = mask.format;
        const value = el.value;
        const segments = this.getDateSegments(value, format);
        if (!segments.length)
            return;
        const caret = el.selectionStart ?? value.length;
        let idx = segments.findIndex((s) => caret >= s.start && caret <= s.end);
        if (idx === -1) {
            idx = segments.findIndex((s) => caret < s.start);
            if (idx === -1)
                idx = segments.length - 1;
            const prevSeg = segments[idx - 1];
            if (idx > 0 && prevSeg && caret > prevSeg.end)
                idx = idx - 1;
        }
        if (idx < 0)
            idx = 0;
        let day = 1;
        let month = 1;
        let year = 2000;
        for (const seg of segments) {
            const n = seg.raw ? Number(seg.raw) : NaN;
            if (Number.isNaN(n))
                continue;
            if (seg.kind === 'day')
                day = n;
            else if (seg.kind === 'month')
                month = n;
            else
                year = n;
        }
        if (month < 1)
            month = 1;
        if (month > 12)
            month = 12;
        let maxDay = this.daysInMonth(year > 0 ? year : 2000, month);
        if (day < 1)
            day = 1;
        if (day > maxDay)
            day = maxDay;
        const seg = segments[idx];
        if (!seg)
            return;
        if (seg.kind === 'day') {
            if (key === 'ArrowUp') {
                day = day + 1;
                if (day > maxDay)
                    day = 1;
            }
            else {
                day = day - 1;
                if (day < 1)
                    day = maxDay;
            }
        }
        else if (seg.kind === 'month') {
            if (key === 'ArrowUp') {
                month = month + 1;
                if (month > 12)
                    month = 1;
            }
            else {
                month = month - 1;
                if (month < 1)
                    month = 12;
            }
        }
        else {
            if (key === 'ArrowUp')
                year = year + 1;
            else {
                year = year - 1;
                if (year < 0)
                    year = 0;
            }
        }
        maxDay = this.daysInMonth(year > 0 ? year : 2000, month);
        if (day > maxDay)
            day = maxDay;
        const newValue = this.formatDateFromParts(day, month, year, format);
        el.value = newValue;
        this.dispatchInputEvent();
        const newSegments = this.getDateSegments(newValue, format);
        const newSeg = newSegments[idx] ?? newSegments[newSegments.length - 1];
        if (newSeg)
            this.safeSetSelectionRange(el, newSeg.start, newSeg.end);
    }
    splitTimeFormat(format) {
        const tokens = [];
        const seps = [];
        let currentSep = '';
        let i = 0;
        const isTokenChar = (c) => c === 'H' || c === 'm' || c === 's';
        while (i < format.length) {
            const c = format[i];
            if (!c)
                break;
            if (!isTokenChar(c)) {
                currentSep += c;
                i++;
                continue;
            }
            seps.push(currentSep);
            currentSep = '';
            const ch = c;
            let token = ch;
            let j = i + 1;
            while (j < format.length) {
                const nextChar = format[j];
                if (!nextChar || nextChar !== ch)
                    break;
                token += nextChar;
                j++;
            }
            tokens.push(token);
            i = j;
        }
        seps.push(currentSep);
        return { tokens, seps };
    }
    getTimeSegments(value, format) {
        const { tokens, seps } = this.splitTimeFormat(format);
        const segments = [];
        let pos = 0;
        if (seps[0]) {
            const s0 = seps[0];
            if (value.startsWith(s0))
                pos += s0.length;
        }
        for (let i = 0; i < tokens.length; i++) {
            const tok = tokens[i];
            if (!tok)
                continue;
            const ch = tok[0];
            if (!ch)
                continue;
            const kind = ch === 'H' ? 'hour' : ch === 'm' ? 'minute' : 'second';
            const start = pos;
            let end = pos;
            while (end < value.length) {
                const char = value[end];
                if (!char || !/\d/.test(char))
                    break;
                end++;
            }
            const raw = value.slice(start, end);
            segments.push({ kind, start, end, raw });
            pos = end;
            const sep = seps[i + 1] ?? '';
            if (sep && value.substr(pos, sep.length) === sep) {
                pos += sep.length;
            }
        }
        return segments;
    }
    formatTimeFromParts(hour, minute, second, format) {
        const { tokens, seps } = this.splitTimeFormat(format);
        let result = seps[0] ?? '';
        for (let i = 0; i < tokens.length; i++) {
            const tok = tokens[i];
            if (!tok)
                continue;
            const ch = tok[0];
            if (!ch)
                continue;
            const len = tok.length;
            if (ch === 'H')
                result += String(hour).padStart(len, '0');
            else if (ch === 'm')
                result += String(minute).padStart(len, '0');
            else
                result += String(second).padStart(len, '0');
            if (i < tokens.length - 1)
                result += seps[i + 1] ?? '';
        }
        return result;
    }
    normalizeTimeValue(value, format) {
        if (!value)
            return value;
        const segments = this.getTimeSegments(value, format);
        if (!segments.length)
            return value;
        let hour = 0;
        let minute = 0;
        let second = 0;
        for (const seg of segments) {
            const n = seg.raw ? Number(seg.raw) : NaN;
            if (Number.isNaN(n))
                continue;
            if (seg.kind === 'hour')
                hour = n;
            else if (seg.kind === 'minute')
                minute = n;
            else
                second = n;
        }
        if (hour < 0)
            hour = 0;
        if (hour > 23)
            hour = 23;
        if (minute < 0)
            minute = 0;
        if (minute > 59)
            minute = 59;
        if (second < 0)
            second = 0;
        if (second > 59)
            second = 59;
        return this.formatTimeFromParts(hour, minute, second, format);
    }
    applyTimeMaskDigitsOnly(digits, format) {
        const { tokens, seps } = this.splitTimeFormat(format);
        if (!tokens.length)
            return digits;
        const firstSep = seps[1] ?? '';
        const secondSep = seps[2] ?? '';
        const firstToken = tokens[1];
        const secondToken = tokens[2];
        const hasMinutes = tokens.length >= 2 && firstToken?.[0] === 'm';
        const hasSeconds = tokens.length >= 3 && secondToken?.[0] === 's';
        if (hasMinutes && !hasSeconds) {
            if (digits.length <= 2) {
                if (digits.length === 2 && firstSep)
                    return digits + firstSep;
                return digits;
            }
            if (digits.length <= 4) {
                const hRaw = digits.slice(0, 2);
                const mRaw = digits.slice(2);
                let res = hRaw;
                if (firstSep)
                    res += firstSep;
                if (mRaw.length)
                    res += mRaw;
                return res;
            }
            const hStr = digits.slice(0, 2);
            const mStr = digits.slice(2, 4);
            let hour = Number(hStr || '0');
            let minute = Number(mStr || '0');
            if (hour < 0)
                hour = 0;
            if (hour > 23)
                hour = 23;
            if (minute < 0)
                minute = 0;
            if (minute > 59)
                minute = 59;
            return this.formatTimeFromParts(hour, minute, 0, format);
        }
        if (hasMinutes && hasSeconds) {
            if (digits.length <= 2) {
                if (digits.length === 2 && firstSep)
                    return digits + firstSep;
                return digits;
            }
            if (digits.length <= 4) {
                const hRaw = digits.slice(0, 2);
                const mRaw = digits.slice(2);
                let res = hRaw;
                if (firstSep)
                    res += firstSep;
                if (mRaw.length) {
                    res += mRaw;
                    if (mRaw.length === 2 && secondSep)
                        res += secondSep;
                }
                return res;
            }
            if (digits.length <= 6) {
                const hRaw = digits.slice(0, 2);
                const mRaw = digits.slice(2, 4);
                const sRaw = digits.slice(4);
                let res = hRaw;
                if (firstSep)
                    res += firstSep;
                res += mRaw;
                if (secondSep)
                    res += secondSep;
                res += sRaw;
                return res;
            }
            const hStr = digits.slice(0, 2);
            const mStr = digits.slice(2, 4);
            const sStr = digits.slice(4, 6);
            let hour = Number(hStr || '0');
            let minute = Number(mStr || '0');
            let second = Number(sStr || '0');
            if (hour < 0)
                hour = 0;
            if (hour > 23)
                hour = 23;
            if (minute < 0)
                minute = 0;
            if (minute > 59)
                minute = 59;
            if (second < 0)
                second = 0;
            if (second > 59)
                second = 59;
            return this.formatTimeFromParts(hour, minute, second, format);
        }
        return digits;
    }
    applyTimeMask(raw, format) {
        if (!raw)
            return '';
        const hasSeparator = /[^0-9]/.test(raw);
        const { tokens, seps } = this.splitTimeFormat(format);
        if (!tokens.length)
            return raw.replace(/\D/g, '');
        if (!hasSeparator) {
            const digits = raw.replace(/\D/g, '');
            if (!digits)
                return '';
            return this.applyTimeMaskDigitsOnly(digits, format);
        }
        const rawSegs = raw.split(/[^0-9]/);
        const rawSeps = raw.match(/[^0-9]+/g) ?? [];
        const parts = [];
        for (let i = 0; i < tokens.length; i++) {
            const tok = tokens[i];
            if (!tok)
                continue;
            const ch = tok[0];
            if (!ch)
                continue;
            const len = tok.length;
            const rawSeg = (rawSegs[i] ?? '').replace(/\D/g, '');
            const kind = ch === 'H' ? 'hour' : ch === 'm' ? 'minute' : 'second';
            const closed = rawSeg.length >= len;
            parts.push({ kind, raw: rawSeg.slice(0, len), len, closed, out: '' });
        }
        const hourPart = parts.find((p) => p.kind === 'hour');
        const minutePart = parts.find((p) => p.kind === 'minute');
        const secondPart = parts.find((p) => p.kind === 'second');
        let hour = hourPart?.raw ? Number(hourPart.raw) : 0;
        let minute = minutePart?.raw ? Number(minutePart.raw) : 0;
        let second = secondPart?.raw ? Number(secondPart.raw) : 0;
        if (hourPart) {
            if (hourPart.closed && hourPart.raw) {
                if (hour < 0)
                    hour = 0;
                if (hour > 23)
                    hour = 23;
                hourPart.out = String(hour).padStart(hourPart.len, '0');
            }
            else
                hourPart.out = hourPart.raw;
        }
        if (minutePart) {
            if (minutePart.closed && minutePart.raw) {
                if (minute < 0)
                    minute = 0;
                if (minute > 59)
                    minute = 59;
                minutePart.out = String(minute).padStart(minutePart.len, '0');
            }
            else
                minutePart.out = minutePart.raw;
        }
        if (secondPart) {
            if (secondPart.closed && secondPart.raw) {
                if (second < 0)
                    second = 0;
                if (second > 59)
                    second = 59;
                secondPart.out = String(second).padStart(secondPart.len, '0');
            }
            else
                secondPart.out = secondPart.raw;
        }
        const outSegs = parts.map((p) => p.out);
        const hasDigits = parts.map((p) => p.raw.length > 0);
        let result = seps[0] ?? '';
        for (let i = 0; i < parts.length; i++) {
            result += outSegs[i] ?? '';
            if (i < parts.length - 1) {
                const sepFmt = seps[i + 1] ?? '';
                const hadRawSep = i < rawSeps.length;
                const part = parts[i];
                if (!part)
                    continue;
                const segClosed = part.closed;
                const nextHasDigits = hasDigits[i + 1];
                if (sepFmt && (hadRawSep || segClosed || nextHasDigits)) {
                    result += sepFmt;
                }
            }
        }
        return result.replace(/[^0-9]+$/, (sep) => {
            const prefix = result.slice(0, -sep.length);
            return /\d/.test(prefix) ? sep : '';
        });
    }
    adjustTimeSegmentByArrow(key) {
        const mask = this.mask();
        if (!mask || mask.type !== 'time' || !mask.format)
            return;
        const el = this.nativeInput;
        if (!el)
            return;
        const format = mask.format;
        const value = el.value;
        const segments = this.getTimeSegments(value, format);
        if (!segments.length)
            return;
        const caret = el.selectionStart ?? value.length;
        let idx = segments.findIndex((s) => caret >= s.start && caret <= s.end);
        if (idx === -1) {
            idx = segments.findIndex((s) => caret < s.start);
            if (idx === -1)
                idx = segments.length - 1;
            const prevSeg = segments[idx - 1];
            if (idx > 0 && prevSeg && caret > prevSeg.end)
                idx = idx - 1;
        }
        if (idx < 0)
            idx = 0;
        let hour = 0;
        let minute = 0;
        let second = 0;
        for (const seg of segments) {
            const n = seg.raw ? Number(seg.raw) : NaN;
            if (Number.isNaN(n))
                continue;
            if (seg.kind === 'hour')
                hour = n;
            else if (seg.kind === 'minute')
                minute = n;
            else
                second = n;
        }
        const seg = segments[idx];
        if (!seg)
            return;
        if (seg.kind === 'hour') {
            if (key === 'ArrowUp')
                hour = (hour + 1) % 24;
            else
                hour = (hour - 1 + 24) % 24;
        }
        else if (seg.kind === 'minute') {
            if (key === 'ArrowUp')
                minute = (minute + 1) % 60;
            else
                minute = (minute - 1 + 60) % 60;
        }
        else {
            if (key === 'ArrowUp')
                second = (second + 1) % 60;
            else
                second = (second - 1 + 60) % 60;
        }
        const newValue = this.formatTimeFromParts(hour, minute, second, format);
        el.value = newValue;
        this.dispatchInputEvent();
        const newSegments = this.getTimeSegments(newValue, format);
        const newSeg = newSegments[idx] ?? newSegments[newSegments.length - 1];
        if (newSeg)
            this.safeSetSelectionRange(el, newSeg.start, newSeg.end);
    }
    applyNumericMask(raw, allowDecimal) {
        if (!raw)
            return '';
        let result = '';
        let hasDecimal = false;
        for (const ch of raw) {
            if (/\d/.test(ch)) {
                result += ch;
                continue;
            }
            if (allowDecimal && (ch === '.' || ch === ',')) {
                if (!hasDecimal) {
                    hasDecimal = true;
                    result += ch;
                }
            }
        }
        return result;
    }
    applyTextCaseMask(value, type) {
        if (!value)
            return value;
        if (type === 'lowercase')
            return value.toLowerCase();
        return value.toUpperCase();
    }
    countDigitsBeforePos(value, pos) {
        let n = 0;
        for (let i = 0; i < Math.min(pos, value.length); i++) {
            const char = value[i];
            if (char && /\d/.test(char))
                n++;
        }
        return n;
    }
    caretPosAfterDigits(value, digitCount) {
        if (digitCount <= 0)
            return 0;
        let seen = 0;
        for (let i = 0; i < value.length; i++) {
            const char = value[i];
            if (char && /\d/.test(char)) {
                seen++;
                if (seen === digitCount) {
                    return i + 1;
                }
            }
        }
        return value.length;
    }
    clamp(n, min, max) {
        if (n < min)
            return min;
        if (n > max)
            return max;
        return n;
    }
    clampMonth2(raw2) {
        let m = Number(raw2);
        if (Number.isNaN(m))
            m = 1;
        m = this.clamp(m, 1, 12);
        return String(m).padStart(2, '0');
    }
    clampDay2(raw2, month2, year4) {
        let d = Number(raw2);
        if (Number.isNaN(d))
            d = 1;
        let m = month2 ? Number(month2) : 1;
        if (Number.isNaN(m))
            m = 1;
        m = this.clamp(m, 1, 12);
        let y = year4 ? Number(year4) : 2000;
        if (Number.isNaN(y) || y <= 0)
            y = 2000;
        const maxDay = this.daysInMonth(y, m);
        d = this.clamp(d, 1, maxDay);
        return String(d).padStart(2, '0');
    }
    handleDateDigitKey(el, digit) {
        const format = this.mask()?.format || 'dd/MM/yyyy';
        const baseline = this.applyDateMask(el.value ?? '', format);
        if (baseline !== el.value) {
            el.value = baseline;
        }
        const tokens = this.splitDateFormat(format).tokens;
        const lens = tokens.map((t) => t.length);
        const totalLen = lens.reduce((a, b) => a + b, 0);
        const digitsOnly = (el.value ?? '').replace(/\D/g, '').slice(0, totalLen);
        const caret = el.selectionStart ?? (el.value ?? '').length;
        const digitCursor = this.countDigitsBeforePos(el.value ?? '', caret);
        const ranges = [];
        let acc = 0;
        for (const tok of tokens) {
            const kind = tok[0] === 'd' ? 'day' : tok[0] === 'M' ? 'month' : 'year';
            const len = tok.length;
            ranges.push({ start: acc, end: acc + len, kind });
            acc += len;
        }
        let idx = ranges.findIndex((r) => digitCursor < r.end);
        if (idx === -1)
            idx = ranges.length - 1;
        const currentRange = ranges[idx];
        if (idx > 0 && currentRange && digitCursor === currentRange.start) {
            idx = idx - 1;
        }
        const r = ranges[idx];
        if (!r)
            return;
        const tokenLen = r.end - r.start;
        const tokenDigits = digitsOnly.slice(r.start, r.end);
        const isFull = tokenDigits.length >= tokenLen;
        let rel = digitCursor - r.start;
        rel = this.clamp(rel, 0, tokenLen);
        let newToken = tokenDigits;
        if (!isFull) {
            newToken = (tokenDigits.slice(0, rel) + digit + tokenDigits.slice(rel)).slice(0, tokenLen);
        }
        else {
            if (digitCursor >= r.end) {
                newToken = tokenDigits.slice(1) + digit;
            }
            else {
                newToken = tokenDigits.slice(0, rel) + digit + tokenDigits.slice(Math.min(rel + 1, tokenDigits.length));
                newToken = newToken.slice(0, tokenLen);
            }
        }
        const monthRange = ranges.find((x) => x.kind === 'month');
        const yearRange = ranges.find((x) => x.kind === 'year');
        const before = digitsOnly.slice(0, r.start);
        const after = digitsOnly.slice(r.end);
        let nextDigits = (before + newToken + after).slice(0, totalLen);
        const month2 = monthRange ? nextDigits.slice(monthRange.start, monthRange.end).padEnd(2, '') : '';
        const year4 = yearRange ? nextDigits.slice(yearRange.start, yearRange.end).padEnd(4, '') : '';
        if (r.kind === 'month' && newToken.length === 2) {
            const clamped = this.clampMonth2(newToken);
            nextDigits = (before + clamped + after).slice(0, totalLen);
        }
        if (r.kind === 'day' && newToken.length === 2) {
            const clamped = this.clampDay2(newToken, month2.length === 2 ? month2 : undefined, year4.length === 4 ? year4 : undefined);
            nextDigits = (before + clamped + after).slice(0, totalLen);
        }
        if (r.kind === 'year') {
            if (yearRange) {
                const y = nextDigits.slice(yearRange.start, yearRange.end);
                const yFixed = y.slice(0, 4);
                nextDigits = nextDigits.slice(0, yearRange.start) + yFixed + nextDigits.slice(yearRange.end);
                nextDigits = nextDigits.slice(0, totalLen);
            }
        }
        const masked = this.applyDateMaskDigitsOnly(nextDigits, format);
        const didRollAtEnd = isFull && digitCursor >= r.end;
        const nextDigitCursor = didRollAtEnd ? r.end : Math.min(totalLen, digitCursor + 1);
        el.value = masked;
        this.dispatchInputEvent();
        const nextCaret = this.caretPosAfterDigits(masked, nextDigitCursor);
        this.safeSetSelectionRange(el, nextCaret, nextCaret);
    }
    handleTimeDigitKey(el, digit) {
        const format = this.mask()?.format || 'HH:mm';
        const baseline = this.applyTimeMask(el.value ?? '', format);
        if (baseline !== el.value)
            el.value = baseline;
        const tokens = this.splitTimeFormat(format).tokens;
        const lens = tokens.map((t) => t.length);
        const totalLen = lens.reduce((a, b) => a + b, 0);
        const digitsOnly = (el.value ?? '').replace(/\D/g, '').slice(0, totalLen);
        const caret = el.selectionStart ?? (el.value ?? '').length;
        const digitCursor = this.countDigitsBeforePos(el.value ?? '', caret);
        const ranges = [];
        let acc = 0;
        for (const tok of tokens) {
            const kind = tok[0] === 'H' ? 'hour' : tok[0] === 'm' ? 'minute' : 'second';
            const len = tok.length;
            ranges.push({ start: acc, end: acc + len, kind });
            acc += len;
        }
        let idx = ranges.findIndex((r) => digitCursor < r.end);
        if (idx === -1)
            idx = ranges.length - 1;
        const range = ranges[idx];
        if (idx > 0 && range && digitCursor === range.start)
            idx = idx - 1;
        const r = ranges[idx];
        if (!r)
            return;
        const tokenLen = r.end - r.start;
        const tokenDigits = digitsOnly.slice(r.start, r.end);
        const isFull = tokenDigits.length >= tokenLen;
        let rel = digitCursor - r.start;
        rel = this.clamp(rel, 0, tokenLen);
        let newToken = tokenDigits;
        if (!isFull) {
            newToken = (tokenDigits.slice(0, rel) + digit + tokenDigits.slice(rel)).slice(0, tokenLen);
        }
        else {
            if (digitCursor >= r.end) {
                newToken = tokenDigits.slice(1) + digit;
            }
            else {
                newToken = tokenDigits.slice(0, rel) + digit + tokenDigits.slice(Math.min(rel + 1, tokenDigits.length));
                newToken = newToken.slice(0, tokenLen);
            }
        }
        const clamp2 = (v2, max) => {
            let n = Number(v2);
            if (Number.isNaN(n))
                n = 0;
            n = this.clamp(n, 0, max);
            return String(n).padStart(2, '0');
        };
        const before = digitsOnly.slice(0, r.start);
        const after = digitsOnly.slice(r.end);
        if (newToken.length === 2) {
            if (r.kind === 'hour')
                newToken = clamp2(newToken, 23);
            else
                newToken = clamp2(newToken, 59);
        }
        const nextDigits = (before + newToken + after).slice(0, totalLen);
        const masked = this.applyTimeMaskDigitsOnly(nextDigits, format);
        const didRollAtEnd = isFull && digitCursor >= r.end;
        const nextDigitCursor = didRollAtEnd ? r.end : Math.min(totalLen, digitCursor + 1);
        el.value = masked;
        this.dispatchInputEvent();
        const nextCaret = this.caretPosAfterDigits(masked, nextDigitCursor);
        this.safeSetSelectionRange(el, nextCaret, nextCaret);
    }
    normalizePastedDate(raw, format) {
        if (!raw)
            return '';
        const nums = raw.match(/\d+/g) ?? [];
        if (!nums.length)
            return '';
        const { tokens } = this.splitDateFormat(format);
        let day = 1;
        let month = 1;
        let year = 2000;
        if (nums.length >= 3) {
            const a = nums[0] ?? '';
            const b = nums[1] ?? '';
            const c = nums[2] ?? '';
            const aNum = Number(a);
            const bNum = Number(b);
            const cNum = Number(c);
            if (a.length === 4) {
                year = aNum;
                month = bNum;
                day = cNum;
            }
            else if (c.length === 4) {
                day = aNum;
                month = bNum;
                year = cNum;
            }
            else {
                const parts = [a, b, c];
                const map = {
                    d: undefined,
                    M: undefined,
                    y: undefined
                };
                tokens.forEach((t, i) => {
                    const v = Number(parts[i] ?? '');
                    if (!Number.isNaN(v))
                        map[t[0]] = v;
                });
                if (map.d !== undefined)
                    day = map.d;
                if (map.M !== undefined)
                    month = map.M;
                if (map.y !== undefined)
                    year = map.y;
            }
        }
        else {
            const digits = nums.join('').slice(0, 8);
            if (digits.length >= 8) {
                if (format.trim().startsWith('yyyy')) {
                    year = Number(digits.slice(0, 4));
                    month = Number(digits.slice(4, 6));
                    day = Number(digits.slice(6, 8));
                }
                else {
                    day = Number(digits.slice(0, 2));
                    month = Number(digits.slice(2, 4));
                    year = Number(digits.slice(4, 8));
                }
            }
            else {
                return this.applyDateMask(nums.join(''), format);
            }
        }
        if (!Number.isFinite(year) || year <= 0)
            year = 2000;
        year = Math.min(year, 9999);
        month = this.clamp(month, 1, 12);
        const maxDay = this.daysInMonth(year, month);
        day = this.clamp(day, 1, maxDay);
        return this.formatDateFromParts(day, month, year, format);
    }
    normalizePastedTime(raw, format) {
        if (!raw)
            return '';
        const nums = raw.match(/\d+/g) ?? [];
        if (!nums.length)
            return '';
        const digits = nums.join('');
        let hour = 0;
        let minute = 0;
        let second = 0;
        if (digits.length >= 2)
            hour = Number(digits.slice(0, 2));
        if (digits.length >= 4)
            minute = Number(digits.slice(2, 4));
        if (digits.length >= 6)
            second = Number(digits.slice(4, 6));
        hour = this.clamp(hour, 0, 23);
        minute = this.clamp(minute, 0, 59);
        second = this.clamp(second, 0, 59);
        return this.formatTimeFromParts(hour, minute, second, format);
    }
    onInput() {
        const mask = this.mask();
        if (!this.hasMask || !mask)
            return;
        const el = this.nativeInput;
        if (!el)
            return;
        const oldValue = el.value ?? '';
        let value = oldValue;
        const type = mask.type;
        const format = mask.format;
        const prevPos = el.selectionStart ?? oldValue.length;
        if (type === 'date' && format) {
            value = this.applyDateMask(value, format);
        }
        else if (type === 'time' && format) {
            value = this.applyTimeMask(value, format);
        }
        else if (type === 'integer') {
            value = this.applyNumericMask(value, false);
        }
        else if (type === 'number' || type === 'currency') {
            value = this.applyNumericMask(value, true);
        }
        else if (type === 'lowercase' || type === 'uppercase') {
            value = this.applyTextCaseMask(value, type);
        }
        if (value !== oldValue) {
            const oldLen = oldValue.length;
            el.value = value;
            const newLen = value.length;
            const delta = newLen - oldLen;
            const newPos = Math.max(0, Math.min(newLen, prevPos + delta));
            this.safeSetSelectionRange(el, newPos, newPos);
        }
    }
    onBlur() {
        const mask = this.mask();
        if (!mask)
            return;
        const el = this.nativeInput;
        if (!el)
            return;
        if (mask.type === 'date' && mask.format) {
            if (!el.value)
                return;
            const normalized = this.normalizeDateValue(el.value, mask.format);
            if (normalized !== el.value) {
                el.value = normalized;
                this.dispatchInputEvent();
            }
        }
        if (mask.type === 'time' && mask.format) {
            if (!el.value)
                return;
            const normalized = this.normalizeTimeValue(el.value, mask.format);
            if (normalized !== el.value) {
                el.value = normalized;
                this.dispatchInputEvent();
            }
        }
    }
    onFocus() {
        if (!this.mask())
            return;
        if (!this.autoDefault())
            return;
        const el = this.nativeInput;
        if (!el)
            return;
        if (!this._defaultApplied && el.value.trim() === '') {
            this.applyInitialDefaultIfNeeded();
        }
    }
    onKeydown(event) {
        const el = this.nativeInput;
        const mask = this.mask();
        if (!mask || !el || el.readOnly || el.disabled)
            return;
        const type = mask.type;
        const key = event.key;
        if (type === 'date' && mask.format && (key === 'ArrowUp' || key === 'ArrowDown')) {
            event.preventDefault();
            this.adjustDateSegmentByArrow(key);
            return;
        }
        if (type === 'time' && mask.format && (key === 'ArrowUp' || key === 'ArrowDown')) {
            event.preventDefault();
            this.adjustTimeSegmentByArrow(key);
            return;
        }
        if (type === 'date' && mask.format && key === 'Enter') {
            event.preventDefault();
            if (el.value) {
                const normalized = this.normalizeDateValue(el.value, mask.format);
                if (normalized !== el.value) {
                    el.value = normalized;
                    this.dispatchInputEvent();
                }
            }
            return;
        }
        if (type === 'time' && mask.format && key === 'Enter') {
            event.preventDefault();
            if (el.value) {
                const normalized = this.normalizeTimeValue(el.value, mask.format);
                if (normalized !== el.value) {
                    el.value = normalized;
                    this.dispatchInputEvent();
                }
            }
            return;
        }
        if (this.isControlKey(event))
            return;
        if (type === 'lowercase' || type === 'uppercase') {
            return;
        }
        if (type === 'date' || type === 'time') {
            const format = mask.format || '';
            const allowedSeps = new Set();
            for (const c of format) {
                if (!/[dMyHms]/.test(c))
                    allowedSeps.add(c);
            }
            if (/\d/.test(key)) {
                event.preventDefault();
                if (type === 'date')
                    this.handleDateDigitKey(el, key);
                else
                    this.handleTimeDigitKey(el, key);
                return;
            }
            if (allowedSeps.has(key))
                return;
            event.preventDefault();
            return;
        }
        if (type === 'integer') {
            if (!/\d/.test(key))
                event.preventDefault();
            return;
        }
        if (type === 'number' || type === 'currency') {
            if (/\d/.test(key))
                return;
            if (key === '.' || key === ',') {
                const v = el.value;
                if (v.includes('.') || v.includes(',')) {
                    event.preventDefault();
                }
                return;
            }
            event.preventDefault();
            return;
        }
    }
    onPaste(event) {
        const mask = this.mask();
        if (!this.hasMask || !mask)
            return;
        const el = this.nativeInput;
        if (!el)
            return;
        const text = event.clipboardData?.getData('text');
        if (!text)
            return;
        event.preventDefault();
        const type = mask.type;
        const format = mask.format;
        let next = '';
        if (type === 'date' && format) {
            next = this.normalizePastedDate(text, format);
        }
        else if (type === 'time' && format) {
            next = this.normalizePastedTime(text, format);
        }
        else if (type === 'integer') {
            next = text.replace(/\D/g, '');
        }
        else if (type === 'number' || type === 'currency') {
            next = this.applyNumericMask(text, true);
        }
        if (next !== undefined) {
            el.value = next;
            this.dispatchInputEvent();
            this.safeSetSelectionRange(el, next.length, next.length);
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IInputMaskDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.18", type: IInputMaskDirective, isStandalone: true, selector: "[iInputMask]", inputs: { mask: { classPropertyName: "mask", publicName: "iInputMask", isSignal: true, isRequired: false, transformFunction: null }, autoDefault: { classPropertyName: "autoDefault", publicName: "autoDefault", isSignal: true, isRequired: false, transformFunction: null } }, host: { listeners: { "input": "onInput()", "blur": "onBlur()", "focus": "onFocus()", "keydown": "onKeydown($event)", "paste": "onPaste($event)" } }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IInputMaskDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: '[iInputMask]',
                    standalone: true
                }]
        }], ctorParameters: () => [], propDecorators: { mask: [{ type: i0.Input, args: [{ isSignal: true, alias: "iInputMask", required: false }] }], autoDefault: [{ type: i0.Input, args: [{ isSignal: true, alias: "autoDefault", required: false }] }], onInput: [{
                type: HostListener,
                args: ['input']
            }], onBlur: [{
                type: HostListener,
                args: ['blur']
            }], onFocus: [{
                type: HostListener,
                args: ['focus']
            }], onKeydown: [{
                type: HostListener,
                args: ['keydown', ['$event']]
            }], onPaste: [{
                type: HostListener,
                args: ['paste', ['$event']]
            }] } });
class IInput {
    constructor() {
        this.type = input('text', ...(ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []));
        this.placeholder = input('', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
        this.autocomplete = input(undefined, ...(ngDevMode ? [{ debugName: "autocomplete" }] : /* istanbul ignore next */ []));
        this.readonly = input(false, ...(ngDevMode ? [{ debugName: "readonly" }] : /* istanbul ignore next */ []));
        this.invalid = input(false, ...(ngDevMode ? [{ debugName: "invalid" }] : /* istanbul ignore next */ []));
        this.mask = input(undefined, ...(ngDevMode ? [{ debugName: "mask" }] : /* istanbul ignore next */ []));
        this.autoDefault = input(true, ...(ngDevMode ? [{ debugName: "autoDefault" }] : /* istanbul ignore next */ []));
        this.prepend = input(undefined, ...(ngDevMode ? [{ debugName: "prepend" }] : /* istanbul ignore next */ []));
        this.append = input(undefined, ...(ngDevMode ? [{ debugName: "append" }] : /* istanbul ignore next */ []));
        this.disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
        this.value = input(null, ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
        this.inputRef = viewChild.required('inputRef');
        // Internal state driven by the ControlValueAccessor (writeValue / setDisabledState)
        // must live in signals: computed()/templates only re-run when a *signal* dependency
        // changes, so a plain field read from inside a computed() silently goes stale after
        // its first evaluation. Using signal() here keeps effectiveValue()/isDisabled()
        // correctly reactive whether the value comes from the `value`/`disabled` inputs or
        // from an ngModel/formControl driving this component through the CVA methods.
        this._internalValue = signal(null, ...(ngDevMode ? [{ debugName: "_internalValue" }] : /* istanbul ignore next */ []));
        this._cvaDisabled = signal(false, ...(ngDevMode ? [{ debugName: "_cvaDisabled" }] : /* istanbul ignore next */ []));
        this.effectiveValue = computed(() => {
            const externalValue = this.value();
            return externalValue !== null ? externalValue : this._internalValue();
        }, ...(ngDevMode ? [{ debugName: "effectiveValue" }] : /* istanbul ignore next */ []));
        this.isDisabled = computed(() => this.disabled() || this._cvaDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
        this.onChange = () => { };
        this.onTouched = () => { };
        this.prepends = computed(() => {
            const prep = this.prepend();
            if (!prep)
                return [];
            return Array.isArray(prep) ? prep : [prep];
        }, ...(ngDevMode ? [{ debugName: "prepends" }] : /* istanbul ignore next */ []));
        this.appends = computed(() => {
            const app = this.append();
            if (!app)
                return [];
            return Array.isArray(app) ? app : [app];
        }, ...(ngDevMode ? [{ debugName: "appends" }] : /* istanbul ignore next */ []));
    }
    writeValue(value) {
        this._internalValue.set(value ?? '');
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this._cvaDisabled.set(isDisabled);
    }
    handleInput(event) {
        const target = event.target;
        this._internalValue.set(target.value);
        this.onChange(target.value);
    }
    handleBlur() {
        this.onTouched();
    }
    handleHostClick(event) {
        const inputRefEl = this.inputRef();
        if (this.isDisabled() || !inputRefEl) {
            return;
        }
        const target = event.target;
        if (target && target.closest('i-input-addon')) {
            return;
        }
        inputRefEl.nativeElement.focus();
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IInput, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IInput, isStandalone: true, selector: "i-input", inputs: { type: { classPropertyName: "type", publicName: "type", isSignal: true, isRequired: false, transformFunction: null }, placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, autocomplete: { classPropertyName: "autocomplete", publicName: "autocomplete", isSignal: true, isRequired: false, transformFunction: null }, readonly: { classPropertyName: "readonly", publicName: "readonly", isSignal: true, isRequired: false, transformFunction: null }, invalid: { classPropertyName: "invalid", publicName: "invalid", isSignal: true, isRequired: false, transformFunction: null }, mask: { classPropertyName: "mask", publicName: "mask", isSignal: true, isRequired: false, transformFunction: null }, autoDefault: { classPropertyName: "autoDefault", publicName: "autoDefault", isSignal: true, isRequired: false, transformFunction: null }, prepend: { classPropertyName: "prepend", publicName: "prepend", isSignal: true, isRequired: false, transformFunction: null }, append: { classPropertyName: "append", publicName: "append", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null } }, host: { listeners: { "click": "handleHostClick($event)" } }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => IInput),
                multi: true
            }
        ], viewQueries: [{ propertyName: "inputRef", first: true, predicate: ["inputRef"], descendants: true, isSignal: true }], ngImport: i0, template: `@for (i of prepends(); track $index) {
      <i-input-addon [addon]="i" />
    }
    <input
      #inputRef
      [attr.aria-invalid]="invalid() ? 'true' : null"
      [attr.autocomplete]="autocomplete() || null"
      [disabled]="isDisabled()"
      [iInputMask]="mask()"
      [autoDefault]="autoDefault()"
      [placeholder]="placeholder()"
      [readonly]="readonly()"
      [type]="type()"
      [value]="effectiveValue() || ''"
      (blur)="handleBlur()"
      (input)="handleInput($event)" />
    @for (i of appends(); track $index) {
      <i-input-addon [addon]="i" />
    }`, isInline: true, dependencies: [{ kind: "component", type: IInputAddon, selector: "i-input-addon", inputs: ["addon"] }, { kind: "directive", type: IInputMaskDirective, selector: "[iInputMask]", inputs: ["iInputMask", "autoDefault"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IInput, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-input',
                    standalone: true,
                    imports: [IInputAddon, IInputMaskDirective],
                    template: `@for (i of prepends(); track $index) {
      <i-input-addon [addon]="i" />
    }
    <input
      #inputRef
      [attr.aria-invalid]="invalid() ? 'true' : null"
      [attr.autocomplete]="autocomplete() || null"
      [disabled]="isDisabled()"
      [iInputMask]="mask()"
      [autoDefault]="autoDefault()"
      [placeholder]="placeholder()"
      [readonly]="readonly()"
      [type]="type()"
      [value]="effectiveValue() || ''"
      (blur)="handleBlur()"
      (input)="handleInput($event)" />
    @for (i of appends(); track $index) {
      <i-input-addon [addon]="i" />
    }`,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => IInput),
                            multi: true
                        }
                    ]
                }]
        }], propDecorators: { type: [{ type: i0.Input, args: [{ isSignal: true, alias: "type", required: false }] }], placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], autocomplete: [{ type: i0.Input, args: [{ isSignal: true, alias: "autocomplete", required: false }] }], readonly: [{ type: i0.Input, args: [{ isSignal: true, alias: "readonly", required: false }] }], invalid: [{ type: i0.Input, args: [{ isSignal: true, alias: "invalid", required: false }] }], mask: [{ type: i0.Input, args: [{ isSignal: true, alias: "mask", required: false }] }], autoDefault: [{ type: i0.Input, args: [{ isSignal: true, alias: "autoDefault", required: false }] }], prepend: [{ type: i0.Input, args: [{ isSignal: true, alias: "prepend", required: false }] }], append: [{ type: i0.Input, args: [{ isSignal: true, alias: "append", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }], inputRef: [{ type: i0.ViewChild, args: ['inputRef', { isSignal: true }] }], handleHostClick: [{
                type: HostListener,
                args: ['click', ['$event']]
            }] } });
class IFCInput {
    constructor() {
        this.innerInput = viewChild.required(IInput);
        this.ngControl = inject(NgControl, { self: true, optional: true });
        this.formDir = inject(FormGroupDirective, { optional: true });
        this.label = input('', ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
        this.placeholder = input('', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
        this.autocomplete = input(undefined, ...(ngDevMode ? [{ debugName: "autocomplete" }] : /* istanbul ignore next */ []));
        this.readonly = input(false, ...(ngDevMode ? [{ debugName: "readonly" }] : /* istanbul ignore next */ []));
        this.type = input('text', ...(ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []));
        this.mask = input(undefined, ...(ngDevMode ? [{ debugName: "mask" }] : /* istanbul ignore next */ []));
        this.autoDefault = input(true, ...(ngDevMode ? [{ debugName: "autoDefault" }] : /* istanbul ignore next */ []));
        this.prepend = input(undefined, ...(ngDevMode ? [{ debugName: "prepend" }] : /* istanbul ignore next */ []));
        this.append = input(undefined, ...(ngDevMode ? [{ debugName: "append" }] : /* istanbul ignore next */ []));
        this.errorMessage = input(undefined, ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
        // All CVA-driven / form-driven state lives in signals rather than plain fields with
        // manual ChangeDetectorRef.markForCheck() calls. That old pattern was fragile: any
        // computed() that only read plain (non-signal) fields or plain AbstractControl
        // properties (invalid/dirty/touched) never re-evaluated after its first run, because
        // computed() only invalidates when a tracked *signal* dependency changes.
        this._value = signal(null, ...(ngDevMode ? [{ debugName: "_value" }] : /* istanbul ignore next */ []));
        this._cvaDisabled = signal(false, ...(ngDevMode ? [{ debugName: "_cvaDisabled" }] : /* istanbul ignore next */ []));
        // Bumped whenever something outside of writeValue/handleInnerInput could affect
        // validity/errors (form submit, this control's blur, or the control's own
        // statusChanges), so controlInvalid()/resolvedErrorText() have a real signal
        // dependency to react to instead of silently going stale.
        this._formVersion = signal(0, ...(ngDevMode ? [{ debugName: "_formVersion" }] : /* istanbul ignore next */ []));
        this.value = computed(() => this._value(), ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
        this.isDisabled = computed(() => this._cvaDisabled(), ...(ngDevMode ? [{ debugName: "isDisabled" }] : /* istanbul ignore next */ []));
        this.onChange = () => { };
        this.onTouched = () => { };
        this.controlInvalid = computed(() => {
            this._formVersion();
            const c = this.ngControl?.control;
            if (!c)
                return false;
            if (this.formDir) {
                return c.invalid && !!this.formDir.submitted;
            }
            return c.invalid && (c.dirty || c.touched);
        }, ...(ngDevMode ? [{ debugName: "controlInvalid" }] : /* istanbul ignore next */ []));
        this.required = computed(() => isControlRequired(this.ngControl, this.errorMessage()), ...(ngDevMode ? [{ debugName: "required" }] : /* istanbul ignore next */ []));
        this.resolvedErrorText = computed(() => {
            this._formVersion();
            return resolveControlErrorMessage(this.ngControl, this.label(), this.errorMessage());
        }, ...(ngDevMode ? [{ debugName: "resolvedErrorText" }] : /* istanbul ignore next */ []));
        if (this.ngControl) {
            this.ngControl.valueAccessor = this;
        }
        if (this.formDir) {
            this.submitSub = this.formDir.ngSubmit.subscribe(() => {
                this._formVersion.update((v) => v + 1);
            });
        }
        effect((onCleanup) => {
            const control = this.ngControl?.control;
            if (!control)
                return;
            const sub = control.statusChanges.subscribe(() => {
                this._formVersion.update((v) => v + 1);
            });
            onCleanup(() => sub.unsubscribe());
        });
    }
    ngOnDestroy() {
        this.submitSub?.unsubscribe();
        this.statusSub?.unsubscribe();
    }
    writeValue(v) {
        this._value.set(v ?? '');
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this._cvaDisabled.set(isDisabled);
    }
    handleInnerInput(event) {
        const target = event.target;
        const v = target?.value ?? '';
        this._value.set(v);
        this.onChange(v);
    }
    handleInnerBlur() {
        this.onTouched();
        this._formVersion.update((v) => v + 1);
    }
    focusInnerInput() {
        const inner = this.innerInput();
        const inputRefEl = inner?.inputRef();
        if (!this.isDisabled() && inputRefEl) {
            inputRefEl.nativeElement.focus();
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IFCInput, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IFCInput, isStandalone: true, selector: "i-fc-input", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, autocomplete: { classPropertyName: "autocomplete", publicName: "autocomplete", isSignal: true, isRequired: false, transformFunction: null }, readonly: { classPropertyName: "readonly", publicName: "readonly", isSignal: true, isRequired: false, transformFunction: null }, type: { classPropertyName: "type", publicName: "type", isSignal: true, isRequired: false, transformFunction: null }, mask: { classPropertyName: "mask", publicName: "mask", isSignal: true, isRequired: false, transformFunction: null }, autoDefault: { classPropertyName: "autoDefault", publicName: "autoDefault", isSignal: true, isRequired: false, transformFunction: null }, prepend: { classPropertyName: "prepend", publicName: "prepend", isSignal: true, isRequired: false, transformFunction: null }, append: { classPropertyName: "append", publicName: "append", isSignal: true, isRequired: false, transformFunction: null }, errorMessage: { classPropertyName: "errorMessage", publicName: "errorMessage", isSignal: true, isRequired: false, transformFunction: null } }, viewQueries: [{ propertyName: "innerInput", first: true, predicate: IInput, descendants: true, isSignal: true }], ngImport: i0, template: `@if (label()) {
      <label class="i-fc-input__label" (click)="focusInnerInput()">
        {{ label() }} :
        @if (required()) {
          <span class="i-fc-input__required">*</span>
        }
      </label>
    }

    <i-input
      [append]="append()"
      [autocomplete]="autocomplete()"
      [disabled]="isDisabled()"
      [invalid]="controlInvalid()"
      [mask]="mask()"
      [autoDefault]="autoDefault()"
      [placeholder]="placeholder()"
      [prepend]="prepend()"
      [readonly]="readonly()"
      [type]="type()"
      [value]="value()"
      (blur)="handleInnerBlur()"
      (input)="handleInnerInput($event)" />

    @if (controlInvalid() && resolvedErrorText()) {
      <div class="i-fc-input__error">
        {{ resolvedErrorText() }}
      </div>
    }`, isInline: true, dependencies: [{ kind: "component", type: IInput, selector: "i-input", inputs: ["type", "placeholder", "autocomplete", "readonly", "invalid", "mask", "autoDefault", "prepend", "append", "disabled", "value"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IFCInput, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-fc-input',
                    standalone: true,
                    imports: [IInput],
                    template: `@if (label()) {
      <label class="i-fc-input__label" (click)="focusInnerInput()">
        {{ label() }} :
        @if (required()) {
          <span class="i-fc-input__required">*</span>
        }
      </label>
    }

    <i-input
      [append]="append()"
      [autocomplete]="autocomplete()"
      [disabled]="isDisabled()"
      [invalid]="controlInvalid()"
      [mask]="mask()"
      [autoDefault]="autoDefault()"
      [placeholder]="placeholder()"
      [prepend]="prepend()"
      [readonly]="readonly()"
      [type]="type()"
      [value]="value()"
      (blur)="handleInnerBlur()"
      (input)="handleInnerInput($event)" />

    @if (controlInvalid() && resolvedErrorText()) {
      <div class="i-fc-input__error">
        {{ resolvedErrorText() }}
      </div>
    }`,
                    changeDetection: ChangeDetectionStrategy.OnPush
                }]
        }], ctorParameters: () => [], propDecorators: { innerInput: [{ type: i0.ViewChild, args: [i0.forwardRef(() => IInput), { isSignal: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], autocomplete: [{ type: i0.Input, args: [{ isSignal: true, alias: "autocomplete", required: false }] }], readonly: [{ type: i0.Input, args: [{ isSignal: true, alias: "readonly", required: false }] }], type: [{ type: i0.Input, args: [{ isSignal: true, alias: "type", required: false }] }], mask: [{ type: i0.Input, args: [{ isSignal: true, alias: "mask", required: false }] }], autoDefault: [{ type: i0.Input, args: [{ isSignal: true, alias: "autoDefault", required: false }] }], prepend: [{ type: i0.Input, args: [{ isSignal: true, alias: "prepend", required: false }] }], append: [{ type: i0.Input, args: [{ isSignal: true, alias: "append", required: false }] }], errorMessage: [{ type: i0.Input, args: [{ isSignal: true, alias: "errorMessage", required: false }] }] } });
class IInputModule {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IInputModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "21.2.18", ngImport: i0, type: IInputModule, imports: [IInput, IFCInput, IInputAddon, IInputMaskDirective], exports: [IInput, IFCInput, IInputAddon, IInputMaskDirective] }); }
    static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IInputModule }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IInputModule, decorators: [{
            type: NgModule,
            args: [{
                    imports: [IInput, IFCInput, IInputAddon, IInputMaskDirective],
                    exports: [IInput, IFCInput, IInputAddon, IInputMaskDirective]
                }]
        }] });

class IHighlightPipe {
    transform(value, search) {
        if (!value || !search) {
            return value;
        }
        const escaped = search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(escaped, 'gi');
        return value.replace(regex, (match) => {
            return `<span class="highlight-search">${match}</span>`;
        });
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHighlightPipe, deps: [], target: i0.ɵɵFactoryTarget.Pipe }); }
    static { this.ɵpipe = i0.ɵɵngDeclarePipe({ minVersion: "14.0.0", version: "21.2.18", ngImport: i0, type: IHighlightPipe, isStandalone: true, name: "highlight" }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHighlightPipe, decorators: [{
            type: Pipe,
            args: [{
                    name: 'highlight',
                    standalone: true,
                }]
        }] });

class ISelectOptionDefDirective {
    constructor() {
        this.template = inject(TemplateRef);
        this.iSelectOption = input(undefined, ...(ngDevMode ? [{ debugName: "iSelectOption" }] : /* istanbul ignore next */ []));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISelectOptionDefDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "17.1.0", version: "21.2.18", type: ISelectOptionDefDirective, isStandalone: true, selector: "[iSelectOption]", inputs: { iSelectOption: { classPropertyName: "iSelectOption", publicName: "iSelectOption", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISelectOptionDefDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: '[iSelectOption]',
                    standalone: true,
                }]
        }], propDecorators: { iSelectOption: [{ type: i0.Input, args: [{ isSignal: true, alias: "iSelectOption", required: false }] }] } });
class ISelect {
    get displayText() {
        return this._displayText;
    }
    get filterText() {
        return this._filterText;
    }
    get panelPositionClass() {
        const value = (this.panelPosition() || 'bottom left').trim();
        const normalized = value.replace(/\s+/g, '-');
        return `i-options--${normalized}`;
    }
    constructor() {
        this.placeholder = input('', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
        this.disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
        this.invalid = input(false, ...(ngDevMode ? [{ debugName: "invalid" }] : /* istanbul ignore next */ []));
        this.filterDelay = input(200, ...(ngDevMode ? [{ debugName: "filterDelay" }] : /* istanbul ignore next */ []));
        this.panelPosition = input('bottom left', ...(ngDevMode ? [{ debugName: "panelPosition" }] : /* istanbul ignore next */ []));
        this.portalToBody = input(true, ...(ngDevMode ? [{ debugName: "portalToBody" }] : /* istanbul ignore next */ []));
        this.panelOffset = input(6, ...(ngDevMode ? [{ debugName: "panelOffset" }] : /* istanbul ignore next */ []));
        this.matchTriggerWidth = input(false, ...(ngDevMode ? [{ debugName: "matchTriggerWidth" }] : /* istanbul ignore next */ []));
        // Use effect to handle options changes
        this._optionsSignal = input(null, { ...(ngDevMode ? { debugName: "_optionsSignal" } : /* istanbul ignore next */ {}), alias: 'options' });
        // Use effect to handle options$ changes
        this._options$Signal = input(null, { ...(ngDevMode ? { debugName: "_options$Signal" } : /* istanbul ignore next */ {}), alias: 'options$' });
        this._displayWith = (row) => row === null ? '' : String(row);
        this._displayWithExplicit = false;
        this.displayWith = input(undefined, ...(ngDevMode ? [{ debugName: "displayWith" }] : /* istanbul ignore next */ []));
        this.filterPredicate = input((row, term) => {
            const haystack = JSON.stringify(row).toLowerCase();
            return haystack.includes(term);
        }, ...(ngDevMode ? [{ debugName: "filterPredicate" }] : /* istanbul ignore next */ []));
        // value is handled through CVA, no input signal needed
        this.onChanged = output();
        this.onOptionSelected = output();
        this.optionDef = contentChild((ISelectOptionDefDirective), ...(ngDevMode ? [{ debugName: "optionDef" }] : /* istanbul ignore next */ []));
        this.panelRef = viewChild('panel', ...(ngDevMode ? [{ debugName: "panelRef" }] : /* istanbul ignore next */ []));
        this._rawOptions = [];
        this.filteredOptions = [];
        this._modelValue = null;
        this.pendingModelValue = null;
        this._displayText = '';
        this._filterText = '';
        this.isOpen = false;
        this.highlightIndex = -1;
        this.isLoading = false;
        this.filterInput$ = new Subject();
        this.onChange = (value) => {
            void value;
        };
        this.onTouched = () => {
            /* noop */
        };
        this.hostEl = inject(ElementRef);
        this.cdr = inject(ChangeDetectorRef);
        this.zone = inject(NgZone);
        this.panelPortaled = false;
        this.panelOriginalParent = null;
        this.panelOriginalNextSibling = null;
        this.repositionRaf = 0;
        this.listeningGlobal = false;
        // Setup filter subscription
        this.filterInputSub = this.filterInput$
            .pipe(debounceTime(this.filterDelay()))
            .subscribe((val) => {
            this.zone.run(() => {
                this.handleInputText(val);
                this.isLoading = false;
                this.cdr.markForCheck();
            });
        });
        // Effect to handle options changes
        effect(() => {
            const options = this._optionsSignal();
            this._rawOptions = options ?? [];
            this.applyFilter(this.isOpen);
            this.syncModelToView();
        });
        // Effect to handle options$ changes
        effect(() => {
            const options$ = this._options$Signal();
            this.cleanupOptionsSub();
            if (options$) {
                this.isLoading = true;
                this.cdr.markForCheck();
                this.optionsSub = options$.subscribe({
                    next: (rows) => {
                        this.zone.run(() => {
                            this._rawOptions = rows ?? [];
                            this.applyFilter(this.isOpen);
                            this.syncModelToView();
                            this.isLoading = false;
                            this.cdr.markForCheck();
                        });
                    },
                    error: () => {
                        this.zone.run(() => {
                            this.isLoading = false;
                            this.cdr.markForCheck();
                        });
                    },
                });
            }
        });
        // Effect to handle displayWith changes
        effect(() => {
            const value = this.displayWith();
            if (value === undefined || value === null) {
                this._displayWithExplicit = false;
                this._displayWith = (row) => (row === null ? '' : String(row));
            }
            else {
                this._displayWith = value;
                this._displayWithExplicit = true;
            }
        });
    }
    ngAfterViewChecked() {
        const panelEl = this.panelRef();
        if (this.isOpen && this.portalToBody() && panelEl?.nativeElement) {
            this.ensurePanelPortaled();
            this.ensureGlobalListeners();
        }
    }
    ngOnDestroy() {
        this.cleanupOptionsSub();
        this.filterInputSub?.unsubscribe();
        this.removeGlobalListeners();
        this.restorePanelIfNeeded();
    }
    cleanupOptionsSub() {
        if (this.optionsSub) {
            this.optionsSub.unsubscribe();
            this.optionsSub = undefined;
        }
    }
    writeValue(value) {
        this._modelValue = value;
        if (!this._rawOptions.length) {
            this.pendingModelValue = value;
            this._displayText = this.resolveDisplayText(value);
            return;
        }
        this.syncModelToView();
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(_isDisabled) {
        // Note: disabled is an input signal, so we can't set it here
        // This method is part of CVA interface but doesn't apply to signal inputs
        // The parent component should update the [disabled] input binding instead
    }
    syncModelToView() {
        const options = this._rawOptions;
        if (!options.length) {
            this._displayText = this.resolveDisplayText(this._modelValue);
            return;
        }
        const valueToUse = this._modelValue !== null && this._modelValue !== undefined
            ? this._modelValue
            : this.pendingModelValue;
        if (valueToUse === null || valueToUse === undefined) {
            this._displayText = '';
            this.pendingModelValue = null;
        }
        else {
            const found = options.find((row) => row === valueToUse) ?? null;
            const row = found ?? valueToUse;
            this._modelValue = found ?? valueToUse;
            this._displayText = this.resolveDisplayText(row);
            this.pendingModelValue = null;
        }
        if (!this.isOpen) {
            this._filterText = '';
            this.highlightIndex = -1;
            return;
        }
        this.applyFilter(true);
    }
    applyFilter(force = false) {
        if (!this.isOpen && !force)
            return;
        const term = (this._filterText || '').toLowerCase();
        if (!term) {
            this.filteredOptions = [...this._rawOptions];
        }
        else {
            this.filteredOptions = this._rawOptions.filter((row) => this.filterPredicate()(row, term));
        }
        if (this.highlightIndex >= this.filteredOptions.length || this.filteredOptions.length === 0) {
            this.highlightIndex = -1;
        }
    }
    get hasOptions() {
        return this.filteredOptions.length > 0;
    }
    get hasNoResults() {
        return this.isOpen && !!this._filterText && this.filteredOptions.length === 0;
    }
    resolveDisplayText(row) {
        if (row === null)
            return '';
        const dw = this._displayWith;
        if (typeof dw === 'function' && this._displayWithExplicit) {
            return dw(row);
        }
        if (typeof dw === 'string') {
            const path = dw.split('.');
            let value = row;
            for (const segment of path) {
                if (value === null || value === undefined)
                    return '';
                value = value[segment];
            }
            return value !== null && value !== undefined ? String(value) : '';
        }
        if (!this._displayWithExplicit && row !== null && typeof row === 'object') {
            const entries = Object.entries(row);
            if (!entries.length)
                return '';
            const labelEntry = entries[1] ?? entries[0];
            const labelValue = labelEntry?.[1];
            return labelValue !== null && labelValue !== undefined ? String(labelValue) : '';
        }
        if (!this._displayWithExplicit && (row === null || typeof row !== 'object')) {
            const primitive = row;
            const match = this._rawOptions.find((opt) => {
                if (opt === null || typeof opt !== 'object')
                    return false;
                const entries = Object.entries(opt);
                if (!entries.length)
                    return false;
                const valueEntry = entries[0];
                return valueEntry?.[1] === primitive;
            });
            if (match) {
                const entries = Object.entries(match);
                if (!entries.length)
                    return String(primitive);
                const labelEntry = entries[1] ?? entries[0];
                const labelValue = labelEntry?.[1];
                return labelValue !== null && labelValue !== undefined
                    ? String(labelValue)
                    : String(primitive);
            }
        }
        if (typeof dw === 'function') {
            return dw(row);
        }
        return '';
    }
    handleInputText(val) {
        this._displayText = val;
        this._filterText = val;
        if (!this.isOpen) {
            this.openDropdown();
        }
        else {
            this.applyFilter(true);
            this.scheduleReposition();
        }
    }
    moveHighlight(delta) {
        const len = this.filteredOptions.length;
        if (!len) {
            this.highlightIndex = -1;
            return;
        }
        let index = this.highlightIndex;
        if (index === -1) {
            index = 0;
        }
        else {
            index = (index + delta + len) % len;
        }
        this.setActiveIndex(index);
        this.scrollHighlightedIntoView();
    }
    toggleDropdown(event) {
        if (event) {
            event.preventDefault();
            event.stopPropagation();
        }
        if (this.disabled())
            return;
        if (!this.isOpen) {
            this.openDropdown();
        }
        else if (this.hasNoResults) {
            this._displayText = '';
            this._filterText = '';
            this.applyFilter(true);
            this.scheduleReposition();
        }
        else {
            this.syncModelToView();
            this.closeDropdown();
        }
        setTimeout(() => this.focus());
    }
    openDropdown() {
        if (this.disabled())
            return;
        if (this.isOpen)
            return;
        this.isOpen = true;
        this._filterText = '';
        this.filteredOptions = [...this._rawOptions];
        this.cdr.detectChanges();
        if (this.portalToBody()) {
            this.ensurePanelPortaled();
        }
        const panel = this.getPanelElement();
        if (panel) {
            panel.style.visibility = 'hidden';
            panel.style.pointerEvents = 'none';
        }
        this.ensureGlobalListeners();
        /*
         * Important:
         * Do not rely only on an after-callback to reveal the panel.
         * repositionPanelNow() reveals the panel after positioning succeeds.
         */
        this.scheduleReposition();
        const len = this.filteredOptions.length;
        if (len === 0) {
            this.highlightIndex = -1;
            return;
        }
        const current = this._modelValue;
        if (current !== null) {
            const idx = this.filteredOptions.indexOf(current);
            if (idx >= 0) {
                this.highlightIndex = idx;
                this.scrollHighlightedIntoView();
                return;
            }
        }
        this.highlightIndex = 0;
        this.scrollHighlightedIntoView();
    }
    closeDropdown() {
        if (!this.isOpen)
            return;
        this.isOpen = false;
        this.highlightIndex = -1;
        this.removeGlobalListeners();
        this.restorePanelIfNeeded();
        this.cdr.detectChanges();
    }
    selectRow(row, event) {
        event?.preventDefault();
        event?.stopPropagation();
        this._modelValue = row;
        this._displayText = this.resolveDisplayText(row);
        this._filterText = '';
        this.filteredOptions = [...this._rawOptions];
        this.onChange(row);
        this.onTouched();
        const payload = {
            value: row,
            label: this._displayText,
        };
        this.onChanged.emit(payload);
        this.onOptionSelected.emit(payload);
        this.closeDropdown();
        this.cdr.markForCheck();
    }
    isRowSelected(row) {
        return this._modelValue === row;
    }
    scrollHighlightedIntoView() {
        setTimeout(() => {
            if (!this.isOpen)
                return;
            const list = this.getPanelElement();
            if (!list)
                return;
            const items = list.querySelectorAll('.i-option');
            const el = items[this.highlightIndex];
            el?.scrollIntoView?.({ block: 'nearest' });
        });
    }
    focus() {
        if (this.disabled())
            return;
        const input = this.hostEl.nativeElement.querySelector('i-input input');
        input?.focus();
    }
    handleKeydown(event) {
        const options = this.filteredOptions;
        switch (event.key) {
            case 'ArrowDown':
                event.preventDefault();
                if (!this.isOpen) {
                    this.openDropdown();
                }
                else if (options.length) {
                    this.moveHighlight(1);
                }
                break;
            case 'ArrowUp':
                event.preventDefault();
                if (!this.isOpen) {
                    this.openDropdown();
                }
                else if (options.length) {
                    this.moveHighlight(-1);
                }
                break;
            case 'Enter':
                event.preventDefault();
                if (!this.isOpen) {
                    this.openDropdown();
                }
                else if (this.highlightIndex >= 0 && this.highlightIndex < options.length) {
                    const option = options[this.highlightIndex];
                    if (option !== undefined) {
                        this.selectRow(option);
                    }
                }
                break;
            case 'Escape':
                if (this.isOpen) {
                    event.preventDefault();
                    this.closeDropdown();
                }
                break;
        }
    }
    onHostInput(event) {
        const target = event.target;
        if (!target)
            return;
        this.isLoading = true;
        this.filterInput$.next(target.value);
    }
    onDocumentClick(event) {
        if (!this.isOpen)
            return;
        const target = event.target;
        if (!target)
            return;
        const host = this.hostEl.nativeElement;
        const panel = this.getPanelElement();
        const insideHost = host.contains(target);
        const insidePanel = !!panel && panel.contains(target);
        if (!insideHost && !insidePanel) {
            this.closeDropdown();
        }
    }
    get appendAddon() {
        if (this.isLoading) {
            return {
                type: 'loading',
                visible: true,
            };
        }
        return {
            type: 'button',
            icon: this.isOpen ? 'angle-up' : 'angle-down',
            onClick: () => this.toggleDropdown(),
            variant: 'primary',
            visible: true,
        };
    }
    get hasOptionsList() {
        return this.isOpen && this.hasOptions;
    }
    setActiveIndex(idx) {
        if (idx < 0 || idx >= this.filteredOptions.length) {
            this.highlightIndex = -1;
        }
        else {
            this.highlightIndex = idx;
        }
    }
    getPanelElement() {
        const panelSignal = this.panelRef();
        return panelSignal?.nativeElement ?? null;
    }
    getAnchorRect() {
        const host = this.hostEl.nativeElement;
        const iInput = host.querySelector('i-input');
        const hostRect = host.getBoundingClientRect?.() ?? null;
        const inputRect = iInput?.getBoundingClientRect?.() ?? null;
        const rect = inputRect ?? hostRect;
        if (!rect)
            return null;
        const viewportWidth = window.innerWidth;
        const safeLeft = Math.max(0, rect.left);
        const safeRight = Math.min(viewportWidth, rect.right);
        const safeWidth = Math.max(1, safeRight - safeLeft);
        return {
            bottom: rect.bottom,
            height: rect.height,
            left: safeLeft,
            right: safeLeft + safeWidth,
            top: rect.top,
            width: safeWidth,
            x: safeLeft,
            y: rect.y,
            toJSON: () => ({}),
        };
    }
    ensurePanelPortaled() {
        if (!this.portalToBody)
            return;
        const panel = this.getPanelElement();
        if (!panel)
            return;
        if (panel.parentNode === document.body) {
            this.panelPortaled = true;
            panel.classList.add('i-options--portaled');
            return;
        }
        this.panelOriginalParent = panel.parentNode;
        this.panelOriginalNextSibling = panel.nextSibling;
        panel.classList.add('i-options--portaled');
        document.body.appendChild(panel);
        this.panelPortaled = true;
    }
    restorePanelIfNeeded() {
        const panel = this.getPanelElement();
        if (!this.panelPortaled) {
            if (panel) {
                this.clearPanelRuntimeStyles(panel);
                panel.classList.remove('i-options--portaled');
            }
            this.panelOriginalParent = null;
            this.panelOriginalNextSibling = null;
            return;
        }
        if (!panel) {
            this.panelPortaled = false;
            this.panelOriginalParent = null;
            this.panelOriginalNextSibling = null;
            return;
        }
        this.clearPanelRuntimeStyles(panel);
        panel.classList.remove('i-options--portaled');
        const parent = this.panelOriginalParent;
        if (parent) {
            try {
                if (this.panelOriginalNextSibling && this.panelOriginalNextSibling.parentNode === parent) {
                    parent.insertBefore(panel, this.panelOriginalNextSibling);
                }
                else {
                    parent.appendChild(panel);
                }
            }
            catch {
                // Angular will clean up the view anyway.
            }
        }
        this.panelPortaled = false;
        this.panelOriginalParent = null;
        this.panelOriginalNextSibling = null;
    }
    scheduleReposition(after) {
        if (!this.isOpen)
            return;
        if (this.repositionRaf) {
            cancelAnimationFrame(this.repositionRaf);
        }
        this.zone.runOutsideAngular(() => {
            this.repositionRaf = requestAnimationFrame(() => {
                this.repositionRaf = 0;
                this.repositionPanelNow();
                after?.();
            });
        });
    }
    revealPanel(panel) {
        panel.style.visibility = 'visible';
        panel.style.pointerEvents = '';
    }
    clearPanelRuntimeStyles(panel) {
        panel.style.visibility = '';
        panel.style.pointerEvents = '';
        panel.style.position = '';
        panel.style.zIndex = '';
        panel.style.boxSizing = '';
        panel.style.overflowX = '';
        panel.style.overflowY = '';
        panel.style.width = '';
        panel.style.minWidth = '';
        panel.style.maxWidth = '';
        panel.style.maxHeight = '';
        panel.style.left = '';
        panel.style.top = '';
    }
    repositionPanelNow() {
        if (!this.isOpen)
            return;
        const panel = this.getPanelElement();
        const rect = this.getAnchorRect();
        if (!panel || !rect)
            return;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const gap = 8;
        const availableWidth = Math.max(1, vw - gap * 2);
        const computedMinWidth = Number.parseFloat(window.getComputedStyle(panel).minWidth);
        const minWidth = Number.isFinite(computedMinWidth)
            ? Math.min(computedMinWidth, availableWidth)
            : 0;
        const pos = (this.panelPosition() || 'bottom left').trim().toLowerCase();
        panel.style.position = 'fixed';
        panel.style.zIndex = '2000';
        panel.style.boxSizing = 'border-box';
        panel.style.overflowX = 'clip';
        panel.style.overflowY = 'auto';
        panel.style.maxWidth = `${Math.floor(availableWidth)}px`;
        const triggerWidth = Math.min(Math.max(1, Math.round(rect.width)), availableWidth);
        if (this.matchTriggerWidth()) {
            panel.style.width = `${triggerWidth}px`;
            panel.style.minWidth = `${triggerWidth}px`;
        }
        else {
            const panelMinWidth = Math.max(triggerWidth, minWidth);
            panel.style.width = 'max-content';
            panel.style.minWidth = `${Math.floor(panelMinWidth)}px`;
        }
        const panelRect = panel.getBoundingClientRect();
        const panelWidth = Math.min(Math.max(1, panelRect.width), availableWidth);
        const wantTop = pos.startsWith('top');
        const wantBottom = pos.startsWith('bottom') ||
            (!pos.startsWith('top') && !pos.startsWith('left') && !pos.startsWith('right'));
        const wantLeft = pos.includes('left') || pos === 'left';
        const wantRight = pos.includes('right') || pos === 'right';
        const alignRight = wantRight && !wantLeft;
        let left = alignRight ? rect.right - panelWidth : rect.left;
        const maxLeft = Math.max(gap, vw - panelWidth - gap);
        left = Math.min(Math.max(gap, left), maxLeft);
        if (pos === 'left') {
            left = rect.left - panelWidth - this.panelOffset();
            left = Math.min(Math.max(gap, left), maxLeft);
            const panelHeight = Math.min(panelRect.height, Math.max(60, vh - gap * 2));
            const top = Math.min(Math.max(gap, rect.top), Math.max(gap, vh - panelHeight - gap));
            panel.style.left = `${Math.round(left)}px`;
            panel.style.top = `${Math.round(top)}px`;
            const maxH = Math.max(60, vh - top - gap);
            panel.style.maxHeight = `${Math.floor(maxH)}px`;
            this.revealPanel(panel);
            return;
        }
        if (pos === 'right') {
            left = rect.right + this.panelOffset();
            left = Math.min(Math.max(gap, left), maxLeft);
            const panelHeight = Math.min(panelRect.height, Math.max(60, vh - gap * 2));
            const top = Math.min(Math.max(gap, rect.top), Math.max(gap, vh - panelHeight - gap));
            panel.style.left = `${Math.round(left)}px`;
            panel.style.top = `${Math.round(top)}px`;
            const maxH = Math.max(60, vh - top - gap);
            panel.style.maxHeight = `${Math.floor(maxH)}px`;
            this.revealPanel(panel);
            return;
        }
        const spaceBelow = vh - rect.bottom - this.panelOffset() - gap;
        const spaceAbove = rect.top - this.panelOffset() - gap;
        let side = wantTop && !wantBottom ? 'top' : 'bottom';
        if (side === 'bottom' && panelRect.height > spaceBelow && spaceAbove > spaceBelow) {
            side = 'top';
        }
        else if (side === 'top' && panelRect.height > spaceAbove && spaceBelow > spaceAbove) {
            side = 'bottom';
        }
        const maxH = Math.max(60, side === 'bottom' ? spaceBelow : spaceAbove);
        panel.style.maxHeight = `${Math.floor(maxH)}px`;
        const panelHeight = Math.min(panelRect.height, maxH);
        const rawTop = side === 'bottom'
            ? rect.bottom + this.panelOffset()
            : rect.top - panelHeight - this.panelOffset();
        const maxTop = Math.max(gap, vh - panelHeight - gap);
        const top = Math.min(Math.max(gap, rawTop), maxTop);
        panel.style.left = `${Math.round(left)}px`;
        panel.style.top = `${Math.round(top)}px`;
        this.revealPanel(panel);
    }
    ensureGlobalListeners() {
        if (this.listeningGlobal)
            return;
        this.zone.runOutsideAngular(() => {
            const onAnyScroll = () => this.scheduleReposition();
            const onResize = () => this.scheduleReposition();
            window.addEventListener('scroll', onAnyScroll, true);
            document.addEventListener('scroll', onAnyScroll, true);
            window.addEventListener('resize', onResize, true);
            this._removeGlobal = () => {
                window.removeEventListener('scroll', onAnyScroll, true);
                document.removeEventListener('scroll', onAnyScroll, true);
                window.removeEventListener('resize', onResize, true);
            };
            this.listeningGlobal = true;
        });
    }
    removeGlobalListeners() {
        if (!this.listeningGlobal)
            return;
        const rm = this._removeGlobal;
        if (rm) {
            rm();
        }
        delete this._removeGlobal;
        this.listeningGlobal = false;
        if (this.repositionRaf) {
            cancelAnimationFrame(this.repositionRaf);
            this.repositionRaf = 0;
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISelect, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: ISelect, isStandalone: true, selector: "i-select", inputs: { placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, invalid: { classPropertyName: "invalid", publicName: "invalid", isSignal: true, isRequired: false, transformFunction: null }, filterDelay: { classPropertyName: "filterDelay", publicName: "filterDelay", isSignal: true, isRequired: false, transformFunction: null }, panelPosition: { classPropertyName: "panelPosition", publicName: "panelPosition", isSignal: true, isRequired: false, transformFunction: null }, portalToBody: { classPropertyName: "portalToBody", publicName: "portalToBody", isSignal: true, isRequired: false, transformFunction: null }, panelOffset: { classPropertyName: "panelOffset", publicName: "panelOffset", isSignal: true, isRequired: false, transformFunction: null }, matchTriggerWidth: { classPropertyName: "matchTriggerWidth", publicName: "matchTriggerWidth", isSignal: true, isRequired: false, transformFunction: null }, _optionsSignal: { classPropertyName: "_optionsSignal", publicName: "options", isSignal: true, isRequired: false, transformFunction: null }, _options$Signal: { classPropertyName: "_options$Signal", publicName: "options$", isSignal: true, isRequired: false, transformFunction: null }, displayWith: { classPropertyName: "displayWith", publicName: "displayWith", isSignal: true, isRequired: false, transformFunction: null }, filterPredicate: { classPropertyName: "filterPredicate", publicName: "filterPredicate", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onChanged: "onChanged", onOptionSelected: "onOptionSelected" }, host: { listeners: { "keydown": "handleKeydown($event)", "input": "onHostInput($event)", "document:click": "onDocumentClick($event)" } }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => ISelect),
                multi: true,
            },
        ], queries: [{ propertyName: "optionDef", first: true, predicate: (ISelectOptionDefDirective), descendants: true, isSignal: true }], viewQueries: [{ propertyName: "panelRef", first: true, predicate: ["panel"], descendants: true, isSignal: true }], ngImport: i0, template: `
    <i-input
      [append]="appendAddon"
      [invalid]="invalid() || hasNoResults"
      [placeholder]="placeholder()"
      [readonly]="disabled()"
      [value]="displayText"
    />

    @if (hasOptionsList) {
      <i-options #panel class="i-options scroll scroll-y" [ngClass]="panelPositionClass">
        @for (row of filteredOptions; track row; let idx = $index) {
          <div
            class="i-option"
            [class.active]="highlightIndex === idx"
            [class.selected]="isRowSelected(row)"
            (mousedown)="selectRow(row, $event)"
            (mouseenter)="setActiveIndex(idx)"
          >
            @if (optionDef()?.template) {
              <div class="i-option-label">
                <ng-container
                  *ngTemplateOutlet="optionDef()!.template; context: { $implicit: row, row: row }"
                />
              </div>
            } @else {
              <div
                class="i-option-label"
                [innerHTML]="resolveDisplayText(row) | highlight: filterText"
              ></div>
            }

            @if (isRowSelected(row)) {
              <span class="i-option-check">
                <i-icon icon="check" />
              </span>
            }
          </div>
        }
      </i-options>
    }
  `, isInline: true, dependencies: [{ kind: "component", type: IIcon, selector: "i-icon", inputs: ["icon", "size"] }, { kind: "directive", type: NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }, { kind: "component", type: IInput, selector: "i-input", inputs: ["type", "placeholder", "autocomplete", "readonly", "invalid", "mask", "autoDefault", "prepend", "append", "disabled", "value"] }, { kind: "directive", type: NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "pipe", type: IHighlightPipe, name: "highlight" }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISelect, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-select',
                    standalone: true,
                    imports: [IIcon, NgTemplateOutlet, IHighlightPipe, IInput, NgClass],
                    template: `
    <i-input
      [append]="appendAddon"
      [invalid]="invalid() || hasNoResults"
      [placeholder]="placeholder()"
      [readonly]="disabled()"
      [value]="displayText"
    />

    @if (hasOptionsList) {
      <i-options #panel class="i-options scroll scroll-y" [ngClass]="panelPositionClass">
        @for (row of filteredOptions; track row; let idx = $index) {
          <div
            class="i-option"
            [class.active]="highlightIndex === idx"
            [class.selected]="isRowSelected(row)"
            (mousedown)="selectRow(row, $event)"
            (mouseenter)="setActiveIndex(idx)"
          >
            @if (optionDef()?.template) {
              <div class="i-option-label">
                <ng-container
                  *ngTemplateOutlet="optionDef()!.template; context: { $implicit: row, row: row }"
                />
              </div>
            } @else {
              <div
                class="i-option-label"
                [innerHTML]="resolveDisplayText(row) | highlight: filterText"
              ></div>
            }

            @if (isRowSelected(row)) {
              <span class="i-option-check">
                <i-icon icon="check" />
              </span>
            }
          </div>
        }
      </i-options>
    }
  `,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => ISelect),
                            multi: true,
                        },
                    ],
                }]
        }], ctorParameters: () => [], propDecorators: { placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], invalid: [{ type: i0.Input, args: [{ isSignal: true, alias: "invalid", required: false }] }], filterDelay: [{ type: i0.Input, args: [{ isSignal: true, alias: "filterDelay", required: false }] }], panelPosition: [{ type: i0.Input, args: [{ isSignal: true, alias: "panelPosition", required: false }] }], portalToBody: [{ type: i0.Input, args: [{ isSignal: true, alias: "portalToBody", required: false }] }], panelOffset: [{ type: i0.Input, args: [{ isSignal: true, alias: "panelOffset", required: false }] }], matchTriggerWidth: [{ type: i0.Input, args: [{ isSignal: true, alias: "matchTriggerWidth", required: false }] }], _optionsSignal: [{ type: i0.Input, args: [{ isSignal: true, alias: "options", required: false }] }], _options$Signal: [{ type: i0.Input, args: [{ isSignal: true, alias: "options$", required: false }] }], displayWith: [{ type: i0.Input, args: [{ isSignal: true, alias: "displayWith", required: false }] }], filterPredicate: [{ type: i0.Input, args: [{ isSignal: true, alias: "filterPredicate", required: false }] }], onChanged: [{ type: i0.Output, args: ["onChanged"] }], onOptionSelected: [{ type: i0.Output, args: ["onOptionSelected"] }], optionDef: [{ type: i0.ContentChild, args: [i0.forwardRef(() => ISelectOptionDefDirective), { isSignal: true }] }], panelRef: [{ type: i0.ViewChild, args: ['panel', { isSignal: true }] }], handleKeydown: [{
                type: HostListener,
                args: ['keydown', ['$event']]
            }], onHostInput: [{
                type: HostListener,
                args: ['input', ['$event']]
            }], onDocumentClick: [{
                type: HostListener,
                args: ['document:click', ['$event']]
            }] } });
class IFCSelect {
    // Keep value as property with getter/setter for CVA compatibility
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = v ?? null;
        const select = this.innerSelect();
        if (select) {
            select.writeValue(this._value);
        }
        this.cdr.markForCheck();
    }
    constructor() {
        this.innerSelect = viewChild.required((ISelect));
        this.label = input('', ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
        this.placeholder = input('', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
        this.options = input(null, ...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
        this.options$ = input(null, ...(ngDevMode ? [{ debugName: "options$" }] : /* istanbul ignore next */ []));
        this.displayWith = input(undefined, ...(ngDevMode ? [{ debugName: "displayWith" }] : /* istanbul ignore next */ []));
        this.filterDelay = input(200, ...(ngDevMode ? [{ debugName: "filterDelay" }] : /* istanbul ignore next */ []));
        this.filterPredicate = input((row, term) => {
            const haystack = JSON.stringify(row).toLowerCase();
            return haystack.includes(term);
        }, ...(ngDevMode ? [{ debugName: "filterPredicate" }] : /* istanbul ignore next */ []));
        this.panelPosition = input('bottom left', ...(ngDevMode ? [{ debugName: "panelPosition" }] : /* istanbul ignore next */ []));
        this.panelOffset = input(6, ...(ngDevMode ? [{ debugName: "panelOffset" }] : /* istanbul ignore next */ []));
        this.portalToBody = input(true, ...(ngDevMode ? [{ debugName: "portalToBody" }] : /* istanbul ignore next */ []));
        this.matchTriggerWidth = input(false, ...(ngDevMode ? [{ debugName: "matchTriggerWidth" }] : /* istanbul ignore next */ []));
        this.errorMessage = input(undefined, ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
        this.onChanged = output();
        this.onOptionSelected = output();
        this._value = null;
        this.isDisabled = false;
        this.onChange = () => {
            /* noop */
        };
        this.onTouched = () => {
            /* noop */
        };
        this.ngControl = inject(NgControl, {
            self: true,
            optional: true,
        });
        this.formDir = inject(FormGroupDirective, {
            optional: true,
        });
        this.cdr = inject(ChangeDetectorRef);
        // Computed signals for validation
        this.controlInvalid = computed(() => {
            const c = this.ngControl?.control;
            if (!c)
                return false;
            if (this.formDir) {
                return c.invalid && !!this.formDir.submitted;
            }
            return c.invalid && (c.dirty || c.touched);
        }, ...(ngDevMode ? [{ debugName: "controlInvalid" }] : /* istanbul ignore next */ []));
        this.required = computed(() => {
            return isControlRequired(this.ngControl, this.errorMessage());
        }, ...(ngDevMode ? [{ debugName: "required" }] : /* istanbul ignore next */ []));
        this.resolvedErrorText = computed(() => {
            return resolveControlErrorMessage(this.ngControl, this.label(), this.errorMessage());
        }, ...(ngDevMode ? [{ debugName: "resolvedErrorText" }] : /* istanbul ignore next */ []));
        if (this.ngControl) {
            this.ngControl.valueAccessor = this;
        }
        if (this.formDir) {
            this.submitSub = this.formDir.ngSubmit.subscribe(() => {
                this.cdr.markForCheck();
            });
        }
        // Effect to sync value to innerSelect when it becomes available
        effect(() => {
            const select = this.innerSelect();
            if (select) {
                select.writeValue(this._value);
                select.setDisabledState(this.isDisabled);
            }
        });
    }
    ngOnDestroy() {
        this.submitSub?.unsubscribe();
    }
    writeValue(v) {
        this._value = v ?? null;
        const select = this.innerSelect();
        if (select) {
            select.writeValue(this._value);
        }
        this.cdr.markForCheck();
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.isDisabled = isDisabled;
        const select = this.innerSelect();
        if (select) {
            select.setDisabledState(isDisabled);
        }
        this.cdr.markForCheck();
    }
    handleSelectChange(change) {
        this._value = change.value ?? null;
        this.onChange(this._value);
        this.onTouched();
        this.onChanged.emit(change);
        this.onOptionSelected.emit(change);
    }
    focusInnerSelect() {
        const select = this.innerSelect();
        if (!this.isDisabled && select) {
            select.focus();
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IFCSelect, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IFCSelect, isStandalone: true, selector: "i-fc-select", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, options: { classPropertyName: "options", publicName: "options", isSignal: true, isRequired: false, transformFunction: null }, options$: { classPropertyName: "options$", publicName: "options$", isSignal: true, isRequired: false, transformFunction: null }, displayWith: { classPropertyName: "displayWith", publicName: "displayWith", isSignal: true, isRequired: false, transformFunction: null }, filterDelay: { classPropertyName: "filterDelay", publicName: "filterDelay", isSignal: true, isRequired: false, transformFunction: null }, filterPredicate: { classPropertyName: "filterPredicate", publicName: "filterPredicate", isSignal: true, isRequired: false, transformFunction: null }, panelPosition: { classPropertyName: "panelPosition", publicName: "panelPosition", isSignal: true, isRequired: false, transformFunction: null }, panelOffset: { classPropertyName: "panelOffset", publicName: "panelOffset", isSignal: true, isRequired: false, transformFunction: null }, portalToBody: { classPropertyName: "portalToBody", publicName: "portalToBody", isSignal: true, isRequired: false, transformFunction: null }, matchTriggerWidth: { classPropertyName: "matchTriggerWidth", publicName: "matchTriggerWidth", isSignal: true, isRequired: false, transformFunction: null }, errorMessage: { classPropertyName: "errorMessage", publicName: "errorMessage", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onChanged: "onChanged", onOptionSelected: "onOptionSelected" }, viewQueries: [{ propertyName: "innerSelect", first: true, predicate: (ISelect), descendants: true, isSignal: true }], ngImport: i0, template: `
    @if (label()) {
      <label class="i-fc-select__label" (click)="focusInnerSelect()">
        {{ label() }} :
        @if (required()) {
          <span class="i-fc-select__required">*</span>
        }
      </label>
    }

    <i-select
      [disabled]="isDisabled"
      [displayWith]="displayWith()"
      [filterDelay]="filterDelay()"
      [filterPredicate]="filterPredicate()"
      [invalid]="controlInvalid()"
      [matchTriggerWidth]="matchTriggerWidth()"
      [options]="options()"
      [options$]="options$()"
      [panelOffset]="panelOffset()"
      [panelPosition]="panelPosition()"
      [placeholder]="placeholder()"
      [portalToBody]="portalToBody()"
      (onChanged)="handleSelectChange($event)"
    >
      <ng-content />
    </i-select>

    @if (controlInvalid() && resolvedErrorText()) {
      <div class="i-fc-select__error">
        {{ resolvedErrorText() }}
      </div>
    }
  `, isInline: true, dependencies: [{ kind: "component", type: ISelect, selector: "i-select", inputs: ["placeholder", "disabled", "invalid", "filterDelay", "panelPosition", "portalToBody", "panelOffset", "matchTriggerWidth", "options", "options$", "displayWith", "filterPredicate"], outputs: ["onChanged", "onOptionSelected"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IFCSelect, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-fc-select',
                    standalone: true,
                    imports: [ISelect],
                    template: `
    @if (label()) {
      <label class="i-fc-select__label" (click)="focusInnerSelect()">
        {{ label() }} :
        @if (required()) {
          <span class="i-fc-select__required">*</span>
        }
      </label>
    }

    <i-select
      [disabled]="isDisabled"
      [displayWith]="displayWith()"
      [filterDelay]="filterDelay()"
      [filterPredicate]="filterPredicate()"
      [invalid]="controlInvalid()"
      [matchTriggerWidth]="matchTriggerWidth()"
      [options]="options()"
      [options$]="options$()"
      [panelOffset]="panelOffset()"
      [panelPosition]="panelPosition()"
      [placeholder]="placeholder()"
      [portalToBody]="portalToBody()"
      (onChanged)="handleSelectChange($event)"
    >
      <ng-content />
    </i-select>

    @if (controlInvalid() && resolvedErrorText()) {
      <div class="i-fc-select__error">
        {{ resolvedErrorText() }}
      </div>
    }
  `,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                }]
        }], ctorParameters: () => [], propDecorators: { innerSelect: [{ type: i0.ViewChild, args: [i0.forwardRef(() => ISelect), { isSignal: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], options: [{ type: i0.Input, args: [{ isSignal: true, alias: "options", required: false }] }], options$: [{ type: i0.Input, args: [{ isSignal: true, alias: "options$", required: false }] }], displayWith: [{ type: i0.Input, args: [{ isSignal: true, alias: "displayWith", required: false }] }], filterDelay: [{ type: i0.Input, args: [{ isSignal: true, alias: "filterDelay", required: false }] }], filterPredicate: [{ type: i0.Input, args: [{ isSignal: true, alias: "filterPredicate", required: false }] }], panelPosition: [{ type: i0.Input, args: [{ isSignal: true, alias: "panelPosition", required: false }] }], panelOffset: [{ type: i0.Input, args: [{ isSignal: true, alias: "panelOffset", required: false }] }], portalToBody: [{ type: i0.Input, args: [{ isSignal: true, alias: "portalToBody", required: false }] }], matchTriggerWidth: [{ type: i0.Input, args: [{ isSignal: true, alias: "matchTriggerWidth", required: false }] }], errorMessage: [{ type: i0.Input, args: [{ isSignal: true, alias: "errorMessage", required: false }] }], onChanged: [{ type: i0.Output, args: ["onChanged"] }], onOptionSelected: [{ type: i0.Output, args: ["onOptionSelected"] }] } });

const noop = () => { };
class IDatepicker {
    get displayText() {
        return this._displayText;
    }
    get years() {
        return this._years;
    }
    get monthSelected() {
        return this.months.find((m) => m.value === this.viewMonth) ?? null;
    }
    constructor() {
        this.hostEl = inject((ElementRef));
        this.cdr = inject(ChangeDetectorRef);
        this.zone = inject(NgZone);
        this.renderer = inject(Renderer2);
        this.placeholder = input('', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
        this.disabled = input(false, ...(ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []));
        this.invalid = input(false, ...(ngDevMode ? [{ debugName: "invalid" }] : /* istanbul ignore next */ []));
        this.format = input('dd/MM/yyyy', ...(ngDevMode ? [{ debugName: "format" }] : /* istanbul ignore next */ []));
        this.panelPosition = input('bottom left', ...(ngDevMode ? [{ debugName: "panelPosition" }] : /* istanbul ignore next */ []));
        this.minYear = input(null, { ...(ngDevMode ? { debugName: "minYear" } : /* istanbul ignore next */ {}), transform: (value) => this.coerceYear(value) });
        this.maxYear = input(null, { ...(ngDevMode ? { debugName: "maxYear" } : /* istanbul ignore next */ {}), transform: (value) => this.coerceYear(value) });
        this.minYearRange = input(null, { ...(ngDevMode ? { debugName: "minYearRange" } : /* istanbul ignore next */ {}), transform: (value) => this.coerceYear(value) });
        this.maxYearRange = input(null, { ...(ngDevMode ? { debugName: "maxYearRange" } : /* istanbul ignore next */ {}), transform: (value) => this.coerceYear(value) });
        this.portalToBody = input(true, ...(ngDevMode ? [{ debugName: "portalToBody" }] : /* istanbul ignore next */ []));
        this.matchTriggerWidth = input(true, ...(ngDevMode ? [{ debugName: "matchTriggerWidth" }] : /* istanbul ignore next */ []));
        this.panelOffset = input(6, ...(ngDevMode ? [{ debugName: "panelOffset" }] : /* istanbul ignore next */ []));
        this.value = input(null, ...(ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []));
        this.onChanged = output();
        this.panelRef = viewChild('panel', ...(ngDevMode ? [{ debugName: "panelRef" }] : /* istanbul ignore next */ []));
        this.portalHomeRef = viewChild('portalHome', ...(ngDevMode ? [{ debugName: "portalHomeRef" }] : /* istanbul ignore next */ []));
        this.monthSelectRef = viewChild('monthSelect', ...(ngDevMode ? [{ debugName: "monthSelectRef" }] : /* istanbul ignore next */ []));
        this.yearSelectRef = viewChild('yearSelect', ...(ngDevMode ? [{ debugName: "yearSelectRef" }] : /* istanbul ignore next */ []));
        this._modelValue = null;
        this._displayText = '';
        this.onChange = noop;
        this.onTouched = noop;
        this.isOpen = false;
        this.viewYear = 0;
        this.viewMonth = 0;
        this.weeks = [];
        this.months = [
            { value: 0, label: 'January' },
            { value: 1, label: 'February' },
            { value: 2, label: 'March' },
            { value: 3, label: 'April' },
            { value: 4, label: 'May' },
            { value: 5, label: 'June' },
            { value: 6, label: 'July' },
            { value: 7, label: 'August' },
            { value: 8, label: 'September' },
            { value: 9, label: 'October' },
            { value: 10, label: 'November' },
            { value: 11, label: 'December' }
        ];
        this.weekdays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        this._years = [];
        this.panelPositionClass = computed(() => {
            const value = (this.panelPosition() || 'bottom left').trim();
            return `i-datepicker-panel--${value.replace(/\s+/g, '-')}`;
        }, ...(ngDevMode ? [{ debugName: "panelPositionClass" }] : /* istanbul ignore next */ []));
        this.panelPortaled = false;
        this.originalParent = null;
        this.originalNextSibling = null;
        this.repositionRaf = 0;
        this.listeningGlobal = false;
        if (!this._modelValue && !this._displayText) {
            const today = this.startOfDay(new Date());
            this.updateView(today);
        }
        effect(() => {
            this.minYear();
            this.maxYear();
            this.minYearRange();
            this.maxYearRange();
            this.refreshYearRange();
        });
        effect(() => {
            const v = this.value();
            if (v !== undefined)
                this.writeValue(v);
        });
        effect(() => {
            const monthSelect = this.monthSelectRef();
            const month = this.monthSelected;
            if (monthSelect && month)
                monthSelect.writeValue(month);
        });
        effect(() => {
            const yearSelect = this.yearSelectRef();
            if (yearSelect && this.viewYear)
                yearSelect.writeValue(this.viewYear);
        });
    }
    ngOnDestroy() {
        this.closePanel(true);
    }
    writeValue(value) {
        let date = null;
        if (value instanceof Date) {
            date = this.startOfDay(value);
        }
        else if (typeof value === 'string' && value.trim()) {
            date = this.parseInputDate(value.trim());
        }
        else {
            date = null;
        }
        this._modelValue = date;
        this._displayText = date ? this.formatDate(date) : '';
        const baseDate = this._modelValue ?? this.parseInputDate(this._displayText) ?? this.startOfDay(new Date());
        this.updateView(baseDate);
        this.cdr.markForCheck();
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(_isDisabled) {
        this.cdr.markForCheck();
    }
    get appendAddon() {
        return {
            type: 'button',
            icon: 'calendar',
            visible: true,
            variant: 'primary',
            onClick: () => {
                this.toggleOpen();
                this.getInnerInput()?.focus();
            }
        };
    }
    getPanelEl() {
        return this.panelRef()?.nativeElement ?? null;
    }
    getInnerInput() {
        return this.hostEl.nativeElement.querySelector('i-input input');
    }
    getAnchorRect() {
        const iInput = this.hostEl.nativeElement.querySelector('i-input');
        return iInput?.getBoundingClientRect?.() ?? this.hostEl.nativeElement.getBoundingClientRect();
    }
    syncFromInnerInputSafely() {
        const input = this.getInnerInput();
        if (!input)
            return;
        const raw = (input.value ?? '').trim();
        if (!raw)
            return;
        const parsed = this.parseInputDate(raw);
        if (!parsed)
            return;
        this._modelValue = parsed;
        this._displayText = this.formatDate(parsed);
    }
    handleInput(raw) {
        this._displayText = raw;
        const parsed = this.parseInputDate(raw);
        this._modelValue = parsed;
        if (parsed)
            this.updateView(parsed);
        this.onChange(parsed);
        this.onChanged.emit(parsed);
        if (this.isOpen)
            this.scheduleReposition();
        this.cdr.markForCheck();
    }
    handleBlur() {
        this.onTouched();
    }
    toggleOpen() {
        if (this.disabled())
            return;
        if (!this.isOpen) {
            this.syncFromInnerInputSafely();
            this.initViewFromModel();
            this.openPanel();
        }
        else {
            this.closePanel();
        }
        this.cdr.markForCheck();
    }
    openPanel() {
        if (this.isOpen)
            return;
        this.isOpen = true;
        this.cdr.detectChanges();
        if (this.portalToBody())
            this.ensurePanelPortaled();
        const panel = this.getPanelEl();
        if (panel) {
            panel.style.visibility = 'hidden';
            panel.style.pointerEvents = 'none';
        }
        this.ensureGlobalListeners();
        this.zone.runOutsideAngular(() => {
            if (this.repositionRaf)
                cancelAnimationFrame(this.repositionRaf);
            this.repositionRaf = requestAnimationFrame(() => {
                this.repositionRaf = 0;
                this.repositionPanelNow();
                const p = this.getPanelEl();
                if (p) {
                    p.style.visibility = 'visible';
                    p.style.pointerEvents = '';
                }
            });
        });
    }
    closePanel(skipMark = false) {
        if (!this.isOpen && !this.panelPortaled)
            return;
        this.isOpen = false;
        this.removeGlobalListeners();
        this.restorePanelIfNeeded();
        const panel = this.getPanelEl();
        if (panel) {
            panel.style.position = '';
            panel.style.zIndex = '';
            panel.style.left = '';
            panel.style.top = '';
            panel.style.width = '';
            panel.style.maxHeight = '';
            panel.style.overflowY = '';
            panel.style.boxSizing = '';
            panel.style.visibility = '';
            panel.style.pointerEvents = '';
        }
        if (!skipMark)
            this.cdr.markForCheck();
    }
    ensurePanelPortaled() {
        const panel = this.getPanelEl();
        if (!panel)
            return;
        if (panel.parentNode === document.body) {
            this.panelPortaled = true;
            return;
        }
        this.originalParent = panel.parentNode;
        this.originalNextSibling = panel.nextSibling;
        panel.classList.add('i-datepicker-panel--portaled');
        document.body.appendChild(panel);
        this.panelPortaled = true;
    }
    restorePanelIfNeeded() {
        if (!this.panelPortaled)
            return;
        const panel = this.getPanelEl();
        if (!panel) {
            this.panelPortaled = false;
            return;
        }
        if (panel.parentNode !== document.body) {
            this.panelPortaled = false;
            return;
        }
        const home = this.portalHomeRef()?.nativeElement;
        if (home?.parentNode) {
            panel.classList.remove('i-datepicker-panel--portaled');
            this.renderer.insertBefore(home.parentNode, panel, home.nextSibling);
        }
        else if (this.originalParent) {
            panel.classList.remove('i-datepicker-panel--portaled');
            try {
                if (this.originalNextSibling) {
                    this.originalParent.insertBefore(panel, this.originalNextSibling);
                }
                else {
                    this.originalParent.appendChild(panel);
                }
            }
            catch { }
        }
        this.panelPortaled = false;
        this.originalParent = null;
        this.originalNextSibling = null;
    }
    scheduleReposition() {
        if (!this.isOpen)
            return;
        if (this.repositionRaf)
            cancelAnimationFrame(this.repositionRaf);
        this.zone.runOutsideAngular(() => {
            this.repositionRaf = requestAnimationFrame(() => {
                this.repositionRaf = 0;
                this.repositionPanelNow();
            });
        });
    }
    repositionPanelNow() {
        if (!this.isOpen)
            return;
        const panel = this.getPanelEl();
        const rect = this.getAnchorRect();
        if (!panel || !rect)
            return;
        panel.style.position = 'fixed';
        panel.style.zIndex = '2000';
        panel.style.boxSizing = 'border-box';
        panel.style.overflowY = 'auto';
        if (this.matchTriggerWidth()) {
            panel.style.width = `${Math.round(rect.width)}px`;
        }
        else {
            panel.style.width = '';
        }
        const panelRect = panel.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const gap = 8;
        const offset = this.panelOffset();
        const pos = (this.panelPosition() || 'bottom left').trim().toLowerCase();
        const wantTop = pos.startsWith('top');
        const wantBottom = pos.startsWith('bottom') || (!pos.startsWith('top') && !pos.startsWith('left') && !pos.startsWith('right'));
        const wantLeft = pos.includes('left') || pos === 'left';
        const wantRight = pos.includes('right') || pos === 'right';
        const alignRight = wantRight && !wantLeft;
        let left = alignRight ? rect.right - panelRect.width : rect.left;
        const maxLeft = Math.max(gap, vw - panelRect.width - gap);
        left = Math.min(Math.max(gap, left), maxLeft);
        if (pos === 'left') {
            left = Math.min(Math.max(gap, rect.left - panelRect.width - offset), maxLeft);
            const top = Math.min(Math.max(gap, rect.top), Math.max(gap, vh - panelRect.height - gap));
            panel.style.left = `${Math.round(left)}px`;
            panel.style.top = `${Math.round(top)}px`;
            panel.style.maxHeight = `${Math.floor(Math.max(120, vh - top - gap))}px`;
            return;
        }
        if (pos === 'right') {
            left = Math.min(Math.max(gap, rect.right + offset), maxLeft);
            const top = Math.min(Math.max(gap, rect.top), Math.max(gap, vh - panelRect.height - gap));
            panel.style.left = `${Math.round(left)}px`;
            panel.style.top = `${Math.round(top)}px`;
            panel.style.maxHeight = `${Math.floor(Math.max(120, vh - top - gap))}px`;
            return;
        }
        const spaceBelow = vh - rect.bottom - offset - gap;
        const spaceAbove = rect.top - offset - gap;
        let side = wantTop && !wantBottom ? 'top' : 'bottom';
        if (side === 'bottom' && panelRect.height > spaceBelow && spaceAbove > spaceBelow) {
            side = 'top';
        }
        else if (side === 'top' && panelRect.height > spaceAbove && spaceBelow > spaceAbove) {
            side = 'bottom';
        }
        panel.style.maxHeight = `${Math.floor(Math.max(120, side === 'bottom' ? spaceBelow : spaceAbove))}px`;
        const top = side === 'bottom' ? rect.bottom + offset : rect.top - panelRect.height - offset;
        panel.style.left = `${Math.round(left)}px`;
        panel.style.top = `${Math.round(top)}px`;
    }
    ensureGlobalListeners() {
        if (this.listeningGlobal)
            return;
        this.zone.runOutsideAngular(() => {
            const onAnyScroll = () => this.scheduleReposition();
            const onResize = () => this.scheduleReposition();
            window.addEventListener('scroll', onAnyScroll, true);
            document.addEventListener('scroll', onAnyScroll, true);
            window.addEventListener('resize', onResize, true);
            this._removeGlobal = () => {
                window.removeEventListener('scroll', onAnyScroll, true);
                document.removeEventListener('scroll', onAnyScroll, true);
                window.removeEventListener('resize', onResize, true);
            };
            this.listeningGlobal = true;
        });
    }
    removeGlobalListeners() {
        if (!this.listeningGlobal)
            return;
        const rm = this._removeGlobal;
        if (rm)
            rm();
        delete this._removeGlobal;
        this.listeningGlobal = false;
        if (this.repositionRaf) {
            cancelAnimationFrame(this.repositionRaf);
            this.repositionRaf = 0;
        }
    }
    prevMonth() {
        let nextYear = this.viewYear;
        let nextMonth = this.viewMonth;
        if (nextMonth === 0) {
            nextMonth = 11;
            nextYear -= 1;
        }
        else {
            nextMonth -= 1;
        }
        if (this.clampYear(nextYear) !== nextYear)
            return;
        this.viewYear = nextYear;
        this.viewMonth = nextMonth;
        this.ensureYearRange(this.viewYear);
        this.buildCalendar();
        if (this.isOpen)
            this.scheduleReposition();
        this.cdr.markForCheck();
    }
    nextMonth() {
        let nextYear = this.viewYear;
        let nextMonth = this.viewMonth;
        if (nextMonth === 11) {
            nextMonth = 0;
            nextYear += 1;
        }
        else {
            nextMonth += 1;
        }
        if (this.clampYear(nextYear) !== nextYear)
            return;
        this.viewYear = nextYear;
        this.viewMonth = nextMonth;
        this.ensureYearRange(this.viewYear);
        this.buildCalendar();
        if (this.isOpen)
            this.scheduleReposition();
        this.cdr.markForCheck();
    }
    onMonthChange(change) {
        const row = change?.value;
        if (!row)
            return;
        const month = typeof row === 'object' && 'value' in row ? row.value : row;
        if (typeof month !== 'number' || month < 0 || month > 11)
            return;
        this.viewMonth = month;
        this.buildCalendar();
        if (this.isOpen)
            this.scheduleReposition();
        this.cdr.markForCheck();
    }
    onYearChange(change) {
        const year = change.value;
        if (typeof year !== 'number')
            return;
        this.viewYear = this.clampYear(year);
        this.ensureYearRange(this.viewYear);
        this.buildCalendar();
        if (this.isOpen)
            this.scheduleReposition();
        this.cdr.markForCheck();
    }
    selectDay(day) {
        if (this.disabled())
            return;
        const selected = this.startOfDay(day.date);
        this._modelValue = selected;
        this._displayText = this.formatDate(selected);
        this.onChange(selected);
        this.onTouched();
        this.onChanged.emit(selected);
        this.updateView(selected);
        this.closePanel();
        this.cdr.markForCheck();
    }
    initViewFromModel() {
        let base;
        if (this._modelValue instanceof Date) {
            base = this.startOfDay(this._modelValue);
        }
        else if (this._displayText) {
            base = this.parseInputDate(this._displayText) ?? this.startOfDay(new Date());
        }
        else {
            base = this.startOfDay(new Date());
        }
        this.updateView(base);
    }
    updateView(date) {
        this.viewYear = this.clampYear(date.getFullYear());
        this.viewMonth = date.getMonth();
        this.ensureYearRange(this.viewYear);
        this.buildCalendar();
    }
    ensureYearRange(focusYear) {
        const { min, max } = this.getNormalizedYearBounds();
        const safeFocusYear = this.clampYear(focusYear);
        const start = min ?? safeFocusYear - 50;
        const end = max ?? safeFocusYear + 10;
        if (this._years.length &&
            safeFocusYear >= this._years[0] &&
            safeFocusYear <= this._years[this._years.length - 1] &&
            this._years[0] === start &&
            this._years[this._years.length - 1] === end) {
            return;
        }
        const arr = [];
        for (let y = start; y <= end; y++)
            arr.push(y);
        this._years = arr;
    }
    coerceYear(value) {
        if (value === null || value === undefined || value === '')
            return null;
        const year = Number(value);
        if (!Number.isFinite(year))
            return null;
        return Math.trunc(year);
    }
    getNormalizedYearBounds() {
        const currentYear = new Date().getFullYear();
        const minYr = this.minYear();
        const maxYr = this.maxYear();
        const minYrRange = this.minYearRange();
        const maxYrRange = this.maxYearRange();
        const min = minYr !== null ? minYr : minYrRange !== null ? currentYear + minYrRange : null;
        const max = maxYr !== null ? maxYr : maxYrRange !== null ? currentYear + maxYrRange : null;
        if (min !== null && max !== null && min > max)
            return { min: max, max: min };
        return { min, max };
    }
    clampYear(year) {
        const { min, max } = this.getNormalizedYearBounds();
        if (min !== null && year < min)
            return min;
        if (max !== null && year > max)
            return max;
        return year;
    }
    refreshYearRange() {
        if (!this.viewYear)
            return;
        this.viewYear = this.clampYear(this.viewYear);
        this._years = [];
        this.ensureYearRange(this.viewYear);
        this.buildCalendar();
        this.cdr.markForCheck();
    }
    buildCalendar() {
        const year = this.viewYear;
        const month = this.viewMonth;
        const firstOfMonth = new Date(year, month, 1);
        const startDay = (firstOfMonth.getDay() + 6) % 7;
        const startDate = new Date(year, month, 1 - startDay);
        const weeks = [];
        const current = new Date(startDate);
        const selected = this._modelValue ? this.startOfDay(this._modelValue) : null;
        const today = this.startOfDay(new Date());
        for (let w = 0; w < 6; w++) {
            const row = [];
            for (let i = 0; i < 7; i++) {
                const date = new Date(current);
                row.push({
                    date,
                    inCurrentMonth: date.getMonth() === month,
                    isToday: this.isSameDate(date, today),
                    isSelected: selected ? this.isSameDate(date, selected) : false
                });
                current.setDate(current.getDate() + 1);
            }
            weeks.push(row);
        }
        this.weeks = weeks;
    }
    startOfDay(date) {
        return new Date(date.getFullYear(), date.getMonth(), date.getDate());
    }
    isSameDate(a, b) {
        return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
    }
    parseInputDate(value) {
        if (!value)
            return null;
        const fmt = this.format() || 'yyyy-MM-dd';
        const parts = value.match(/\d+/g);
        if (!parts || parts.length < 3)
            return null;
        const tokens = fmt.match(/(yyyy|MM|dd)/g) ?? ['yyyy', 'MM', 'dd'];
        let year;
        let month;
        let day;
        tokens.forEach((t, idx) => {
            const p = parts[idx];
            if (!p)
                return;
            const n = Number(p);
            if (t === 'yyyy')
                year = n;
            else if (t === 'MM')
                month = n;
            else if (t === 'dd')
                day = n;
        });
        if (!year || !month || !day)
            return null;
        const date = new Date(year, month - 1, day);
        if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
            return null;
        }
        return this.startOfDay(date);
    }
    formatDate(date) {
        return formatDate(date, this.format() || 'yyyy-MM-dd', 'en');
    }
    onHostInput(event) {
        const target = event.target;
        const dateInput = this.getInnerInput();
        if (!dateInput || target !== dateInput)
            return;
        this.handleInput(dateInput.value);
    }
    onHostFocusOut() {
        this.handleBlur();
    }
    onDocumentClick(event) {
        if (!this.isOpen)
            return;
        const target = event.target;
        if (!target)
            return;
        const host = this.hostEl.nativeElement;
        const panel = this.getPanelEl();
        if (host.contains(target) || (panel && panel.contains(target)))
            return;
        const active = document.activeElement;
        const activeInsidePanel = !!panel && !!active && panel.contains(active);
        const clickedInAnySelectOptions = !!target.closest('i-options') || !!target.closest('.i-options');
        if (activeInsidePanel && clickedInAnySelectOptions)
            return;
        this.closePanel();
        this.cdr.markForCheck();
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDatepicker, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IDatepicker, isStandalone: true, selector: "i-datepicker", inputs: { placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, invalid: { classPropertyName: "invalid", publicName: "invalid", isSignal: true, isRequired: false, transformFunction: null }, format: { classPropertyName: "format", publicName: "format", isSignal: true, isRequired: false, transformFunction: null }, panelPosition: { classPropertyName: "panelPosition", publicName: "panelPosition", isSignal: true, isRequired: false, transformFunction: null }, minYear: { classPropertyName: "minYear", publicName: "minYear", isSignal: true, isRequired: false, transformFunction: null }, maxYear: { classPropertyName: "maxYear", publicName: "maxYear", isSignal: true, isRequired: false, transformFunction: null }, minYearRange: { classPropertyName: "minYearRange", publicName: "minYearRange", isSignal: true, isRequired: false, transformFunction: null }, maxYearRange: { classPropertyName: "maxYearRange", publicName: "maxYearRange", isSignal: true, isRequired: false, transformFunction: null }, portalToBody: { classPropertyName: "portalToBody", publicName: "portalToBody", isSignal: true, isRequired: false, transformFunction: null }, matchTriggerWidth: { classPropertyName: "matchTriggerWidth", publicName: "matchTriggerWidth", isSignal: true, isRequired: false, transformFunction: null }, panelOffset: { classPropertyName: "panelOffset", publicName: "panelOffset", isSignal: true, isRequired: false, transformFunction: null }, value: { classPropertyName: "value", publicName: "value", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onChanged: "onChanged" }, host: { listeners: { "input": "onHostInput($event)", "focusout": "onHostFocusOut()", "document:click": "onDocumentClick($event)" } }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => IDatepicker),
                multi: true
            }
        ], viewQueries: [{ propertyName: "panelRef", first: true, predicate: ["panel"], descendants: true, isSignal: true }, { propertyName: "portalHomeRef", first: true, predicate: ["portalHome"], descendants: true, isSignal: true }, { propertyName: "monthSelectRef", first: true, predicate: ["monthSelect"], descendants: true, isSignal: true }, { propertyName: "yearSelectRef", first: true, predicate: ["yearSelect"], descendants: true, isSignal: true }], ngImport: i0, template: `
    <i-input
      [append]="appendAddon"
      [autoDefault]="false"
      [iInputMask]="{ type: 'date', format: format() }"
      [invalid]="invalid()"
      [placeholder]="placeholder()"
      [readonly]="disabled()"
      [value]="displayText" />

    <span #portalHome style="display:none"></span>

    <i-datepicker-panel
      #panel
      class="i-datepicker-panel"
      [ngClass]="panelPositionClass"
      [style.display]="isOpen ? '' : 'none'">
      <div class="i-datepicker-header">
        <i-button icon="prev" size="xs" (click)="prevMonth()" />

        <i-select
          #monthSelect
          class="i-date-picker-month-select"
          [options]="months"
          (onOptionSelected)="onMonthChange($event)" />

        <i-select
          #yearSelect
          class="i-date-picker-year-select"
          [options]="years"
          (onOptionSelected)="onYearChange($event)" />

        <i-button icon="next" size="xs" (click)="nextMonth()" />
      </div>

      <div class="i-datepicker-weekdays">
        @for (w of weekdays; track w) {
          <small>{{ w }}</small>
        }
      </div>

      <div class="i-datepicker-weeks">
        @for (week of weeks; track $index) {
          <div class="i-datepicker-week">
            @for (d of week; track d.date.getTime()) {
              <div
                class="i-datepicker-day"
                [class.current-month]="d.inCurrentMonth"
                [class.selected]="d.isSelected"
                [class.today]="d.isToday && !d.isSelected"
                (click)="selectDay(d)">
                {{ d.date.getDate() }}
              </div>
            }
          </div>
        }
      </div>
    </i-datepicker-panel>
  `, isInline: true, dependencies: [{ kind: "component", type: IInput, selector: "i-input", inputs: ["type", "placeholder", "autocomplete", "readonly", "invalid", "mask", "autoDefault", "prepend", "append", "disabled", "value"] }, { kind: "component", type: IButton, selector: "i-button", inputs: ["disabled", "loading", "type", "loadingText", "variant", "size", "icon", "routerLink", "queryParams", "fragment", "state", "href", "target", "rel"], outputs: ["onClick"] }, { kind: "directive", type: IInputMaskDirective, selector: "[iInputMask]", inputs: ["iInputMask", "autoDefault"] }, { kind: "component", type: ISelect, selector: "i-select", inputs: ["placeholder", "disabled", "invalid", "filterDelay", "panelPosition", "portalToBody", "panelOffset", "matchTriggerWidth", "options", "options$", "displayWith", "filterPredicate"], outputs: ["onChanged", "onOptionSelected"] }, { kind: "directive", type: NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDatepicker, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-datepicker',
                    standalone: true,
                    imports: [IInput, IButton, IInputMaskDirective, ISelect, NgClass],
                    template: `
    <i-input
      [append]="appendAddon"
      [autoDefault]="false"
      [iInputMask]="{ type: 'date', format: format() }"
      [invalid]="invalid()"
      [placeholder]="placeholder()"
      [readonly]="disabled()"
      [value]="displayText" />

    <span #portalHome style="display:none"></span>

    <i-datepicker-panel
      #panel
      class="i-datepicker-panel"
      [ngClass]="panelPositionClass"
      [style.display]="isOpen ? '' : 'none'">
      <div class="i-datepicker-header">
        <i-button icon="prev" size="xs" (click)="prevMonth()" />

        <i-select
          #monthSelect
          class="i-date-picker-month-select"
          [options]="months"
          (onOptionSelected)="onMonthChange($event)" />

        <i-select
          #yearSelect
          class="i-date-picker-year-select"
          [options]="years"
          (onOptionSelected)="onYearChange($event)" />

        <i-button icon="next" size="xs" (click)="nextMonth()" />
      </div>

      <div class="i-datepicker-weekdays">
        @for (w of weekdays; track w) {
          <small>{{ w }}</small>
        }
      </div>

      <div class="i-datepicker-weeks">
        @for (week of weeks; track $index) {
          <div class="i-datepicker-week">
            @for (d of week; track d.date.getTime()) {
              <div
                class="i-datepicker-day"
                [class.current-month]="d.inCurrentMonth"
                [class.selected]="d.isSelected"
                [class.today]="d.isToday && !d.isSelected"
                (click)="selectDay(d)">
                {{ d.date.getDate() }}
              </div>
            }
          </div>
        }
      </div>
    </i-datepicker-panel>
  `,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    providers: [
                        {
                            provide: NG_VALUE_ACCESSOR,
                            useExisting: forwardRef(() => IDatepicker),
                            multi: true
                        }
                    ]
                }]
        }], ctorParameters: () => [], propDecorators: { placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], invalid: [{ type: i0.Input, args: [{ isSignal: true, alias: "invalid", required: false }] }], format: [{ type: i0.Input, args: [{ isSignal: true, alias: "format", required: false }] }], panelPosition: [{ type: i0.Input, args: [{ isSignal: true, alias: "panelPosition", required: false }] }], minYear: [{ type: i0.Input, args: [{ isSignal: true, alias: "minYear", required: false }] }], maxYear: [{ type: i0.Input, args: [{ isSignal: true, alias: "maxYear", required: false }] }], minYearRange: [{ type: i0.Input, args: [{ isSignal: true, alias: "minYearRange", required: false }] }], maxYearRange: [{ type: i0.Input, args: [{ isSignal: true, alias: "maxYearRange", required: false }] }], portalToBody: [{ type: i0.Input, args: [{ isSignal: true, alias: "portalToBody", required: false }] }], matchTriggerWidth: [{ type: i0.Input, args: [{ isSignal: true, alias: "matchTriggerWidth", required: false }] }], panelOffset: [{ type: i0.Input, args: [{ isSignal: true, alias: "panelOffset", required: false }] }], value: [{ type: i0.Input, args: [{ isSignal: true, alias: "value", required: false }] }], onChanged: [{ type: i0.Output, args: ["onChanged"] }], panelRef: [{ type: i0.ViewChild, args: ['panel', { isSignal: true }] }], portalHomeRef: [{ type: i0.ViewChild, args: ['portalHome', { isSignal: true }] }], monthSelectRef: [{ type: i0.ViewChild, args: ['monthSelect', { isSignal: true }] }], yearSelectRef: [{ type: i0.ViewChild, args: ['yearSelect', { isSignal: true }] }], onHostInput: [{
                type: HostListener,
                args: ['input', ['$event']]
            }], onHostFocusOut: [{
                type: HostListener,
                args: ['focusout']
            }], onDocumentClick: [{
                type: HostListener,
                args: ['document:click', ['$event']]
            }] } });
class IFCDatepicker {
    get value() {
        return this._value;
    }
    set value(v) {
        this.applyExternalValue(v ?? null);
    }
    constructor() {
        this.innerDatepicker = viewChild.required('inner');
        this.label = input('', ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
        this.placeholder = input('', ...(ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []));
        this.format = input('dd/MM/yyyy', ...(ngDevMode ? [{ debugName: "format" }] : /* istanbul ignore next */ []));
        this.panelPosition = input('bottom left', ...(ngDevMode ? [{ debugName: "panelPosition" }] : /* istanbul ignore next */ []));
        this.minYear = input(null, ...(ngDevMode ? [{ debugName: "minYear" }] : /* istanbul ignore next */ []));
        this.maxYear = input(null, ...(ngDevMode ? [{ debugName: "maxYear" }] : /* istanbul ignore next */ []));
        this.minYearRange = input(null, ...(ngDevMode ? [{ debugName: "minYearRange" }] : /* istanbul ignore next */ []));
        this.maxYearRange = input(null, ...(ngDevMode ? [{ debugName: "maxYearRange" }] : /* istanbul ignore next */ []));
        this.errorMessage = input(undefined, ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
        this._value = null;
        this.forwardedValue = null;
        this.isDisabled = false;
        this.onChange = noop;
        this.onTouched = noop;
        this.ngControl = inject(NgControl, { self: true, optional: true });
        this.formDir = inject(FormGroupDirective, { optional: true });
        this.cdr = inject(ChangeDetectorRef);
        this.hostEl = inject((ElementRef));
        this.lastEmittedKey = null;
        this.pendingExternal = undefined;
        this.controlInvalid = computed(() => {
            const c = this.ngControl?.control;
            if (!c)
                return false;
            if (this.formDir) {
                return c.invalid && (this.formDir.submitted || c.touched || c.dirty);
            }
            return c.invalid && (c.dirty || c.touched);
        }, ...(ngDevMode ? [{ debugName: "controlInvalid" }] : /* istanbul ignore next */ []));
        this.required = computed(() => isControlRequired(this.ngControl, this.errorMessage()), ...(ngDevMode ? [{ debugName: "required" }] : /* istanbul ignore next */ []));
        this.resolvedErrorText = computed(() => resolveControlErrorMessage(this.ngControl, this.label(), this.errorMessage()), ...(ngDevMode ? [{ debugName: "resolvedErrorText" }] : /* istanbul ignore next */ []));
        if (this.ngControl)
            this.ngControl.valueAccessor = this;
        if (this.formDir) {
            this.submitSub = this.formDir.ngSubmit.subscribe(() => {
                this.cdr.markForCheck();
            });
        }
        effect(() => {
            const inner = this.innerDatepicker();
            if (inner)
                this.cdr.markForCheck();
        });
    }
    ngOnDestroy() {
        this.submitSub?.unsubscribe?.();
    }
    writeValue(v) {
        let next = null;
        if (v instanceof Date) {
            next = v;
        }
        else if (typeof v === 'string' && v.trim()) {
            const parsed = new Date(v);
            next = isNaN(parsed.getTime()) ? null : parsed;
        }
        else {
            next = null;
        }
        this.applyExternalValue(next);
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.isDisabled = isDisabled;
        this.cdr.markForCheck();
    }
    handleDateChange(date) {
        this._value = date ?? null;
        this.lastEmittedKey = this.dateKey(this._value);
        this.onChange(this._value);
        this.onTouched();
    }
    applyExternalValue(next) {
        const nextKey = this.dateKey(next);
        if (this.isInnerInputFocused()) {
            if (nextKey === this.lastEmittedKey) {
                this._value = next ?? null;
                return;
            }
            this.pendingExternal = next ?? null;
            this._value = next ?? null;
            return;
        }
        this.pendingExternal = undefined;
        this._value = next ?? null;
        this.forwardedValue = next ?? null;
        this.cdr.markForCheck();
    }
    tryFlushPendingExternal() {
        if (this.pendingExternal === undefined)
            return;
        const v = this.pendingExternal ?? null;
        this.pendingExternal = undefined;
        this.forwardedValue = v;
        this.cdr.markForCheck();
    }
    set _smartFocusHook(_) { }
    isInnerInputFocused() {
        const input = this.hostEl.nativeElement.querySelector('i-datepicker i-input input');
        const active = document.activeElement;
        if (!input || !active)
            return false;
        return active === input;
    }
    dateKey(d) {
        if (!d || !(d instanceof Date))
            return null;
        const t = d.getTime();
        if (Number.isNaN(t))
            return null;
        const y = d.getFullYear();
        const m = d.getMonth() + 1;
        const day = d.getDate();
        const mm = m < 10 ? `0${m}` : `${m}`;
        const dd = day < 10 ? `0${day}` : `${day}`;
        return `${y}-${mm}-${dd}`;
    }
    focusInnerDatepicker() {
        if (this.isDisabled)
            return;
        const input = this.hostEl.nativeElement.querySelector('i-datepicker i-input input');
        input?.focus();
    }
    onInnerFocusOut() {
        queueMicrotask(() => {
            if (!this.isInnerInputFocused())
                this.tryFlushPendingExternal();
        });
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IFCDatepicker, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IFCDatepicker, isStandalone: true, selector: "i-fc-datepicker", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, placeholder: { classPropertyName: "placeholder", publicName: "placeholder", isSignal: true, isRequired: false, transformFunction: null }, format: { classPropertyName: "format", publicName: "format", isSignal: true, isRequired: false, transformFunction: null }, panelPosition: { classPropertyName: "panelPosition", publicName: "panelPosition", isSignal: true, isRequired: false, transformFunction: null }, minYear: { classPropertyName: "minYear", publicName: "minYear", isSignal: true, isRequired: false, transformFunction: null }, maxYear: { classPropertyName: "maxYear", publicName: "maxYear", isSignal: true, isRequired: false, transformFunction: null }, minYearRange: { classPropertyName: "minYearRange", publicName: "minYearRange", isSignal: true, isRequired: false, transformFunction: null }, maxYearRange: { classPropertyName: "maxYearRange", publicName: "maxYearRange", isSignal: true, isRequired: false, transformFunction: null }, errorMessage: { classPropertyName: "errorMessage", publicName: "errorMessage", isSignal: true, isRequired: false, transformFunction: null } }, viewQueries: [{ propertyName: "innerDatepicker", first: true, predicate: ["inner"], descendants: true, isSignal: true }], ngImport: i0, template: `
    @if (label()) {
      <label class="i-fc-datepicker__label" (click)="focusInnerDatepicker()">
        {{ label() }} :
        @if (required()) {
          <span class="i-fc-datepicker__required">*</span>
        }
      </label>
    }

    <i-datepicker
      #inner
      [disabled]="isDisabled"
      [format]="format()"
      [invalid]="controlInvalid()"
      [maxYear]="maxYear()"
      [maxYearRange]="maxYearRange()"
      [minYear]="minYear()"
      [minYearRange]="minYearRange()"
      [panelPosition]="panelPosition()"
      [placeholder]="placeholder()"
      [value]="forwardedValue"
      (focusout)="onInnerFocusOut()"
      (onChanged)="handleDateChange($event)" />

    @if (controlInvalid() && resolvedErrorText()) {
      <div class="i-fc-datepicker__error">
        {{ resolvedErrorText() }}
      </div>
    }
  `, isInline: true, dependencies: [{ kind: "component", type: IDatepicker, selector: "i-datepicker", inputs: ["placeholder", "disabled", "invalid", "format", "panelPosition", "minYear", "maxYear", "minYearRange", "maxYearRange", "portalToBody", "matchTriggerWidth", "panelOffset", "value"], outputs: ["onChanged"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IFCDatepicker, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-fc-datepicker',
                    standalone: true,
                    imports: [IDatepicker],
                    template: `
    @if (label()) {
      <label class="i-fc-datepicker__label" (click)="focusInnerDatepicker()">
        {{ label() }} :
        @if (required()) {
          <span class="i-fc-datepicker__required">*</span>
        }
      </label>
    }

    <i-datepicker
      #inner
      [disabled]="isDisabled"
      [format]="format()"
      [invalid]="controlInvalid()"
      [maxYear]="maxYear()"
      [maxYearRange]="maxYearRange()"
      [minYear]="minYear()"
      [minYearRange]="minYearRange()"
      [panelPosition]="panelPosition()"
      [placeholder]="placeholder()"
      [value]="forwardedValue"
      (focusout)="onInnerFocusOut()"
      (onChanged)="handleDateChange($event)" />

    @if (controlInvalid() && resolvedErrorText()) {
      <div class="i-fc-datepicker__error">
        {{ resolvedErrorText() }}
      </div>
    }
  `,
                    changeDetection: ChangeDetectionStrategy.OnPush
                }]
        }], ctorParameters: () => [], propDecorators: { innerDatepicker: [{ type: i0.ViewChild, args: ['inner', { isSignal: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], placeholder: [{ type: i0.Input, args: [{ isSignal: true, alias: "placeholder", required: false }] }], format: [{ type: i0.Input, args: [{ isSignal: true, alias: "format", required: false }] }], panelPosition: [{ type: i0.Input, args: [{ isSignal: true, alias: "panelPosition", required: false }] }], minYear: [{ type: i0.Input, args: [{ isSignal: true, alias: "minYear", required: false }] }], maxYear: [{ type: i0.Input, args: [{ isSignal: true, alias: "maxYear", required: false }] }], minYearRange: [{ type: i0.Input, args: [{ isSignal: true, alias: "minYearRange", required: false }] }], maxYearRange: [{ type: i0.Input, args: [{ isSignal: true, alias: "maxYearRange", required: false }] }], errorMessage: [{ type: i0.Input, args: [{ isSignal: true, alias: "errorMessage", required: false }] }] } });

class ITextArea {
    constructor() {
        this.placeholder = '';
        /** Whether the textarea is read-only. */
        this.readonly = false;
        this.rows = 3;
        this.invalid = false;
        /** Internal value storage. */
        this._value = null;
        /** Current disabled state. */
        this.isDisabled = false;
        this.onChange = () => { };
        this.onTouched = () => { };
    }
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = v ?? '';
    }
    get disabled() {
        return this.isDisabled;
    }
    set disabled(value) {
        this.isDisabled = value;
    }
    writeValue(value) {
        this._value = value ?? '';
    }
    registerOnChange(fn) {
        this.onChange = fn;
    }
    /**
     * Registers a callback function that should be called when the control is touched.
     * Part of the ControlValueAccessor interface.
     *
     * @param fn - The callback function
     */
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    /**
     * Sets the disabled state of the control.
     * Part of the ControlValueAccessor interface.
     *
     * @param isDisabled - Whether the control should be disabled
     */
    setDisabledState(isDisabled) {
        this.isDisabled = isDisabled;
    }
    handleInput(event) {
        const target = event.target;
        this._value = target.value;
        this.onChange(this._value);
    }
    handleBlur() {
        this.onTouched();
    }
    handleHostClick() {
        if (!this.isDisabled && this.textareaRef) {
            this.textareaRef.nativeElement.focus();
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ITextArea, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: ITextArea, isStandalone: true, selector: "i-textarea", inputs: { placeholder: "placeholder", readonly: "readonly", rows: "rows", invalid: "invalid", value: "value", disabled: "disabled" }, host: { listeners: { "click": "handleHostClick()" } }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => ITextArea),
                multi: true
            }
        ], viewQueries: [{ propertyName: "textareaRef", first: true, predicate: ["textareaRef"], descendants: true }], ngImport: i0, template: `<textarea
    #textareaRef
    [attr.aria-invalid]="invalid ? 'true' : null"
    [disabled]="isDisabled"
    [placeholder]="placeholder"
    [readonly]="readonly"
    [rows]="rows"
    [value]="_value ?? ''"
    (blur)="handleBlur()"
    (input)="handleInput($event)"></textarea>`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ITextArea, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], propDecorators: { placeholder: [{
                type: Input
            }], readonly: [{
                type: Input
            }], rows: [{
                type: Input
            }], invalid: [{
                type: Input
            }], value: [{
                type: Input
            }], textareaRef: [{
                type: ViewChild,
                args: ['textareaRef']
            }], disabled: [{
                type: Input
            }], handleHostClick: [{
                type: HostListener,
                args: ['click']
            }] } });
class IFCTextArea {
    /**
     * Value of the textarea.
     * Supports both two-way binding and form control usage.
     */
    get value() {
        return this._value;
    }
    set value(v) {
        this._value = v ?? '';
        this.cdr.markForCheck();
    }
    /**
     * Constructor that sets up form control integration.
     * Registers this component as the value accessor and subscribes to form submit events.
     */
    constructor() {
        this.cdr = inject(ChangeDetectorRef);
        this.ngControl = inject(NgControl, { self: true, optional: true });
        /** Optional FormGroupDirective for form submission tracking. */
        this.formDir = inject(FormGroupDirective, { optional: true });
        /** Label text displayed above the textarea. */
        this.label = '';
        /** Placeholder text for the textarea. */
        this.placeholder = '';
        /** Whether the textarea is read-only. */
        this.readonly = false;
        /** Number of visible text rows. */
        this.rows = 3;
        /** Internal value storage. */
        this._value = null;
        /** Current disabled state. */
        this.isDisabled = false;
        /** ControlValueAccessor change callback. */
        this.onChange = () => {
            // Intentionally empty until registered
        };
        /** ControlValueAccessor touched callback. */
        this.onTouched = () => {
            // Intentionally empty until registered
        };
        // Register as the value accessor for the NgControl
        if (this.ngControl) {
            this.ngControl.valueAccessor = this;
        }
        // Subscribe to form submit events to trigger validation display
        if (this.formDir) {
            this.submitSub = this.formDir.ngSubmit.subscribe(() => {
                this.cdr.markForCheck();
            });
        }
    }
    /**
     * Cleanup lifecycle hook.
     * Unsubscribes from form submit events.
     */
    ngOnDestroy() {
        this.submitSub?.unsubscribe();
    }
    /**
     * Writes a new value from the form model into the view.
     * Part of the ControlValueAccessor interface.
     *
     * @param v - The new textarea value
     */
    writeValue(v) {
        this._value = v ?? '';
        this.cdr.markForCheck();
    }
    /**
     * Registers a callback function that should be called when the control's value changes.
     * Part of the ControlValueAccessor interface.
     *
     * @param fn - The callback function
     */
    registerOnChange(fn) {
        this.onChange = fn;
    }
    /**
     * Registers a callback function that should be called when the control is touched.
     * Part of the ControlValueAccessor interface.
     *
     * @param fn - The callback function
     */
    registerOnTouched(fn) {
        this.onTouched = fn;
    }
    /**
     * Sets the disabled state of the control.
     * Part of the ControlValueAccessor interface.
     *
     * @param isDisabled - Whether the control should be disabled
     */
    setDisabledState(isDisabled) {
        this.isDisabled = isDisabled;
        this.cdr.markForCheck();
    }
    /**
     * Handles input events from the inner textarea component.
     * Propagates the value change to the form control.
     *
     * @param event - The input event from the inner textarea
     */
    handleInnerInput(event) {
        const target = event.target;
        const v = target?.value ?? '';
        this._value = v;
        this.onChange(this._value);
        this.cdr.markForCheck();
    }
    /**
     * Handles focus-out events from the inner textarea.
     * Marks the control as touched.
     */
    handleInnerFocusOut() {
        this.onTouched();
        this.cdr.markForCheck();
    }
    /**
     * Focuses the inner textarea element.
     * Called when clicking on the label.
     */
    focusInnerTextarea() {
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
    get controlInvalid() {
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
    get required() {
        return isControlRequired(this.ngControl, this.errorMessage);
    }
    /**
     * Gets the resolved error message for the current validation state.
     *
     * @returns The error message to display, or null if no error
     */
    get resolvedErrorText() {
        return resolveControlErrorMessage(this.ngControl, this.label, this.errorMessage);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IFCTextArea, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IFCTextArea, isStandalone: true, selector: "i-fc-textarea", inputs: { label: "label", placeholder: "placeholder", readonly: "readonly", rows: "rows", errorMessage: "errorMessage", value: "value" }, viewQueries: [{ propertyName: "innerTextarea", first: true, predicate: ITextArea, descendants: true }], ngImport: i0, template: `@if (label) {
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
    }`, isInline: true, dependencies: [{ kind: "component", type: ITextArea, selector: "i-textarea", inputs: ["placeholder", "readonly", "rows", "invalid", "value", "disabled"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IFCTextArea, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], ctorParameters: () => [], propDecorators: { innerTextarea: [{
                type: ViewChild,
                args: [ITextArea]
            }], label: [{
                type: Input
            }], placeholder: [{
                type: Input
            }], readonly: [{
                type: Input
            }], rows: [{
                type: Input
            }], errorMessage: [{
                type: Input
            }], value: [{
                type: Input
            }] } });

const I_DIALOG_DATA = new InjectionToken('I_DIALOG_DATA');
class IDialogRef {
    constructor() {
        this._afterClosed$ = new Subject();
    }
    close(result) {
        this._afterClosed$.next(result);
        this._afterClosed$.complete();
    }
    afterClosed() {
        return this._afterClosed$.asObservable();
    }
}
let DIALOG_ID_COUNTER = 0;
class IDialogService {
    constructor() {
        this._dialogs$ = new BehaviorSubject([]);
        this.dialogs$ = this._dialogs$.asObservable();
    }
    open(component, config = {}) {
        const id = config.id ?? `i-dialog-${++DIALOG_ID_COUNTER}`;
        const ref = new IDialogRef();
        const instance = {
            id,
            component,
            config: {
                width: config.width ?? 'auto',
                height: config.height ?? 'auto',
                disableClose: config.disableClose ?? false,
                backdropClose: config.backdropClose ?? true,
                data: config.data ?? undefined,
                id
            },
            ref
        };
        const dialogs = this._dialogs$.value;
        this._dialogs$.next([...dialogs, instance]);
        ref.afterClosed().subscribe(() => {
            const current = this._dialogs$.value;
            this._dialogs$.next(current.filter((d) => d.id !== id));
        });
        return ref;
    }
    closeById(id, result) {
        const instance = this._dialogs$.value.find((d) => d.id === id);
        if (instance) {
            instance.ref.close(result);
        }
    }
    closeAll() {
        this._dialogs$.value.forEach((d) => d.ref.close());
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogService, deps: [], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogService, providedIn: 'root' }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });
class IDialogContainer {
    constructor() {
        this.isTopMost = false;
        this.rootInjector = inject(Injector);
    }
    ngOnChanges(changes) {
        if (changes['instance'] && this.instance) {
            this.dialogInjector = Injector.create({
                providers: [
                    { provide: I_DIALOG_DATA, useValue: this.instance.config.data },
                    { provide: IDialogRef, useValue: this.instance.ref }
                ],
                parent: this.rootInjector
            });
        }
    }
    get panelStyles() {
        const cfg = this.instance?.config;
        return {
            width: cfg?.width,
            height: cfg?.height
        };
    }
    onEscKey() {
        if (!this.isTopMost)
            return;
        if (!this.instance?.config.disableClose) {
            this.instance.ref.close();
        }
    }
    onBackdropClick() {
        if (!this.isTopMost)
            return;
        if (!this.instance?.config.disableClose && this.instance?.config.backdropClose) {
            this.instance.ref.close();
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogContainer, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: IDialogContainer, isStandalone: true, selector: "i-dialog-container", inputs: { instance: "instance", isTopMost: "isTopMost" }, host: { listeners: { "document:keydown.escape": "onEscKey()" } }, usesOnChanges: true, ngImport: i0, template: `<div class="i-dialog-backdrop" (click)="onBackdropClick()"></div>
    <div class="i-dialog-wrapper">
      <div class="i-dialog-panel" [ngStyle]="panelStyles">
        <ng-container *ngComponentOutlet="instance.component; injector: dialogInjector" />
      </div>
    </div> `, isInline: true, dependencies: [{ kind: "directive", type: NgComponentOutlet, selector: "[ngComponentOutlet]", inputs: ["ngComponentOutlet", "ngComponentOutletInputs", "ngComponentOutletInjector", "ngComponentOutletEnvironmentInjector", "ngComponentOutletContent", "ngComponentOutletNgModule"], exportAs: ["ngComponentOutlet"] }, { kind: "directive", type: NgStyle, selector: "[ngStyle]", inputs: ["ngStyle"] }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogContainer, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-dialog-container',
                    imports: [NgComponentOutlet, NgStyle],
                    template: `<div class="i-dialog-backdrop" (click)="onBackdropClick()"></div>
    <div class="i-dialog-wrapper">
      <div class="i-dialog-panel" [ngStyle]="panelStyles">
        <ng-container *ngComponentOutlet="instance.component; injector: dialogInjector" />
      </div>
    </div> `
                }]
        }], propDecorators: { instance: [{
                type: Input,
                args: [{ required: true }]
            }], isTopMost: [{
                type: Input
            }], onEscKey: [{
                type: HostListener,
                args: ['document:keydown.escape']
            }] } });
class IDialogOutlet {
    constructor() {
        this.dialogService = inject(IDialogService);
        this.dialogs$ = this.dialogService.dialogs$;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogOutlet, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IDialogOutlet, isStandalone: true, selector: "i-dialog-outlet", ngImport: i0, template: `
    @for (dialog of (dialogs$ | async) ?? []; track dialog.id; let last = $last) {
      <i-dialog-container [instance]="dialog" [isTopMost]="last" />
    }
  `, isInline: true, dependencies: [{ kind: "component", type: IDialogContainer, selector: "i-dialog-container", inputs: ["instance", "isTopMost"] }, { kind: "pipe", type: AsyncPipe, name: "async" }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogOutlet, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-dialog-outlet',
                    imports: [AsyncPipe, IDialogContainer],
                    template: `
    @for (dialog of (dialogs$ | async) ?? []; track dialog.id; let last = $last) {
      <i-dialog-container [instance]="dialog" [isTopMost]="last" />
    }
  `
                }]
        }] });
class IDialogCloseDirective {
    constructor() {
        this.dialogRef = inject(IDialogRef);
    }
    onClick(event) {
        event.preventDefault();
        this.dialogRef.close(this.result);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogCloseDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.18", type: IDialogCloseDirective, isStandalone: true, selector: "[i-dialog-close], [iDialogClose]", inputs: { result: ["iDialogClose", "result"] }, host: { listeners: { "click": "onClick($event)" } }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogCloseDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: '[i-dialog-close], [iDialogClose]'
                }]
        }], propDecorators: { result: [{
                type: Input,
                args: ['iDialogClose']
            }], onClick: [{
                type: HostListener,
                args: ['click', ['$event']]
            }] } });
class IDialog {
    constructor() {
        this.actions = ['save', 'cancel'];
        this.onOk = new EventEmitter();
        this.onConfirm = new EventEmitter();
        this.onSave = new EventEmitter();
        this.onCustomAction = new EventEmitter();
    }
    get normalizedActions() {
        return (this.actions ?? []).map((a) => (typeof a === 'string' ? { type: a } : a));
    }
    get saveAction() {
        return this.normalizedActions.find((a) => a.type === 'save');
    }
    get okAction() {
        return this.normalizedActions.find((a) => a.type === 'ok');
    }
    get confirmAction() {
        return this.normalizedActions.find((a) => a.type === 'confirm');
    }
    get customActions() {
        return this.normalizedActions.filter((a) => a.type === 'custom');
    }
    get cancelAction() {
        return this.normalizedActions.find((a) => a.type === 'cancel');
    }
    onConfirmClick() {
        this.onConfirm.emit();
    }
    onOkClick() {
        this.onOk.emit();
    }
    onSaveClick() {
        this.onSave.emit();
    }
    onCustomActionClick(a) {
        this.onCustomAction.emit(a);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialog, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IDialog, isStandalone: true, selector: "i-dialog", inputs: { title: "title", actions: "actions" }, outputs: { onOk: "onOk", onConfirm: "onConfirm", onSave: "onSave", onCustomAction: "onCustomAction" }, ngImport: i0, template: `@if (title) {
      <h4 class="i-dialog-title">{{ title }}</h4>
    }
    <div class="i-dialog-content">
      <ng-content />
    </div>
    @if (actions.length > 0) {
      <div class="i-dialog-actions">
        @if (customActions.length > 0) {
          @for (a of customActions; track $index) {
            <i-button
              [disabled]="a.disabled"
              [icon]="a.icon"
              [loading]="a.loading"
              [ngClass]="a.className"
              [type]="a.buttonType || 'button'"
              [variant]="a.variant || 'primary'"
              (onClick)="onCustomActionClick(a)"
              >{{ a.label }}</i-button
            >
          }
        }
        @if ((okAction || confirmAction || saveAction || cancelAction) && customActions.length > 0) {
          <span class="flex-fill"></span>
        }
        @if (okAction) {
          <i-button
            icon="check"
            variant="primary"
            [disabled]="okAction.disabled"
            [loading]="okAction.loading"
            [ngClass]="okAction.className"
            [type]="okAction.buttonType || 'button'"
            (onClick)="onOkClick()"
            >OK</i-button
          >
        }
        @if (confirmAction) {
          <i-button
            icon="save"
            variant="primary"
            [disabled]="confirmAction.disabled"
            [loading]="confirmAction.loading"
            [ngClass]="confirmAction.className"
            [type]="confirmAction.buttonType || 'button'"
            (onClick)="onConfirmClick()"
            >Confirm</i-button
          >
        }
        @if (saveAction) {
          <i-button
            icon="save"
            variant="primary"
            [disabled]="saveAction.disabled"
            [loading]="saveAction.loading"
            [ngClass]="saveAction.className"
            [type]="saveAction.buttonType || 'button'"
            (onClick)="onSaveClick()"
            >Save</i-button
          >
        }
        @if (cancelAction) {
          <i-button
            i-dialog-close
            icon="cancel"
            variant="danger"
            [disabled]="cancelAction.disabled"
            [loading]="cancelAction.loading"
            [ngClass]="cancelAction.className"
            [type]="cancelAction.buttonType || 'button'"
            >Cancel</i-button
          >
        }
      </div>
    } `, isInline: true, dependencies: [{ kind: "component", type: IButton, selector: "i-button", inputs: ["disabled", "loading", "type", "loadingText", "variant", "size", "icon", "routerLink", "queryParams", "fragment", "state", "href", "target", "rel"], outputs: ["onClick"] }, { kind: "directive", type: NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "directive", type: IDialogCloseDirective, selector: "[i-dialog-close], [iDialogClose]", inputs: ["iDialogClose"] }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialog, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-dialog',
                    imports: [IButton, NgClass, IDialogCloseDirective],
                    template: `@if (title) {
      <h4 class="i-dialog-title">{{ title }}</h4>
    }
    <div class="i-dialog-content">
      <ng-content />
    </div>
    @if (actions.length > 0) {
      <div class="i-dialog-actions">
        @if (customActions.length > 0) {
          @for (a of customActions; track $index) {
            <i-button
              [disabled]="a.disabled"
              [icon]="a.icon"
              [loading]="a.loading"
              [ngClass]="a.className"
              [type]="a.buttonType || 'button'"
              [variant]="a.variant || 'primary'"
              (onClick)="onCustomActionClick(a)"
              >{{ a.label }}</i-button
            >
          }
        }
        @if ((okAction || confirmAction || saveAction || cancelAction) && customActions.length > 0) {
          <span class="flex-fill"></span>
        }
        @if (okAction) {
          <i-button
            icon="check"
            variant="primary"
            [disabled]="okAction.disabled"
            [loading]="okAction.loading"
            [ngClass]="okAction.className"
            [type]="okAction.buttonType || 'button'"
            (onClick)="onOkClick()"
            >OK</i-button
          >
        }
        @if (confirmAction) {
          <i-button
            icon="save"
            variant="primary"
            [disabled]="confirmAction.disabled"
            [loading]="confirmAction.loading"
            [ngClass]="confirmAction.className"
            [type]="confirmAction.buttonType || 'button'"
            (onClick)="onConfirmClick()"
            >Confirm</i-button
          >
        }
        @if (saveAction) {
          <i-button
            icon="save"
            variant="primary"
            [disabled]="saveAction.disabled"
            [loading]="saveAction.loading"
            [ngClass]="saveAction.className"
            [type]="saveAction.buttonType || 'button'"
            (onClick)="onSaveClick()"
            >Save</i-button
          >
        }
        @if (cancelAction) {
          <i-button
            i-dialog-close
            icon="cancel"
            variant="danger"
            [disabled]="cancelAction.disabled"
            [loading]="cancelAction.loading"
            [ngClass]="cancelAction.className"
            [type]="cancelAction.buttonType || 'button'"
            >Cancel</i-button
          >
        }
      </div>
    } `
                }]
        }], propDecorators: { title: [{
                type: Input
            }], actions: [{
                type: Input
            }], onOk: [{
                type: Output
            }], onConfirm: [{
                type: Output
            }], onSave: [{
                type: Output
            }], onCustomAction: [{
                type: Output
            }] } });
class IAlert {
    constructor() {
        this.data = inject(I_DIALOG_DATA);
        this.dialog = inject(IDialogRef);
    }
    get alertClass() {
        return `i-alert i-alert-${this.data.type}`;
    }
    submit() {
        this.dialog.close();
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IAlert, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IAlert, isStandalone: true, selector: "i-alert", ngImport: i0, template: `
    <i-dialog
      [actions]="[
        {
          type: 'ok',
          className: 'w-full'
        }
      ]"
      [ngClass]="alertClass"
      (onOk)="submit()">
      @if (data.type === 'information') {
        <i-icon icon="info" size="3xl" />
      }
      @if (data.type === 'success') {
        <i-icon icon="check-circle" size="3xl" />
      }
      @if (data.type === 'warning') {
        <i-icon icon="exclamation" size="3xl" />
      }
      @if (data.type === 'danger') {
        <i-icon icon="x-circle" size="3xl" />
      }
      <h4>{{ data.title }}</h4>
      <p [innerHtml]="data.description"></p>
    </i-dialog>
  `, isInline: true, dependencies: [{ kind: "directive", type: NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "component", type: IIcon, selector: "i-icon", inputs: ["icon", "size"] }, { kind: "component", type: IDialog, selector: "i-dialog", inputs: ["title", "actions"], outputs: ["onOk", "onConfirm", "onSave", "onCustomAction"] }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IAlert, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-alert',
                    imports: [NgClass, IIcon, IDialog],
                    template: `
    <i-dialog
      [actions]="[
        {
          type: 'ok',
          className: 'w-full'
        }
      ]"
      [ngClass]="alertClass"
      (onOk)="submit()">
      @if (data.type === 'information') {
        <i-icon icon="info" size="3xl" />
      }
      @if (data.type === 'success') {
        <i-icon icon="check-circle" size="3xl" />
      }
      @if (data.type === 'warning') {
        <i-icon icon="exclamation" size="3xl" />
      }
      @if (data.type === 'danger') {
        <i-icon icon="x-circle" size="3xl" />
      }
      <h4>{{ data.title }}</h4>
      <p [innerHtml]="data.description"></p>
    </i-dialog>
  `
                }]
        }] });
class IAlertService {
    constructor() {
        this.dialog = inject(IDialogService);
    }
    show({ title, description, type }) {
        return this.dialog
            .open(IAlert, {
            width: '',
            data: {
                title,
                description,
                type
            },
            disableClose: true
        })
            .afterClosed()
            .pipe(map((result) => !!result));
    }
    information(title, description) {
        return this.show({ title, description, type: 'information' });
    }
    success(title, description) {
        return this.show({ title, description, type: 'success' });
    }
    warning(title, description) {
        return this.show({ title, description, type: 'warning' });
    }
    danger(title, description) {
        return this.show({ title, description, type: 'danger' });
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IAlertService, deps: [], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IAlertService, providedIn: 'root' }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IAlertService, decorators: [{
            type: Injectable,
            args: [{
                    providedIn: 'root'
                }]
        }] });
class IConfirm {
    constructor() {
        this.data = inject(I_DIALOG_DATA);
        this.dialog = inject(IDialogRef);
        this.formBuilder = inject(FormBuilder);
        this.reason = new FormControl('', [Validators.required]);
        this.formGroup = this.formBuilder.group({
            reason: this.reason
        });
    }
    get confirmClass() {
        return `i-confirm i-confirm-${this.data.type}`;
    }
    submit() {
        if (this.data.reason) {
            this.formGroupDir.onSubmit(new Event('submit'));
            return;
        }
        this.dialog.close(true);
    }
    onSubmit() {
        if (this.formGroup.invalid) {
            return;
        }
        this.dialog.close(this.reason.value);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IConfirm, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IConfirm, isStandalone: true, selector: "i-confirm", viewQueries: [{ propertyName: "formGroupDir", first: true, predicate: FormGroupDirective, descendants: true }], ngImport: i0, template: `<i-dialog
    [actions]="[
      {
        type: 'confirm',
        className: 'w-104'
      },
      {
        type: 'cancel',
        className: 'w-104'
      }
    ]"
    [ngClass]="confirmClass"
    (onConfirm)="submit()">
    @if (data.type === 'information') {
      <i-icon icon="info" size="3xl" />
    }
    @if (data.type === 'success') {
      <i-icon icon="check-circle" size="3xl" />
    }
    @if (data.type === 'warning') {
      <i-icon icon="exclamation" size="3xl" />
    }
    @if (data.type === 'danger') {
      <i-icon icon="x-circle" size="3xl" />
    }
    <h4>{{ data.title }}</h4>
    <p [innerHtml]="data.description"></p>
    @if (data.reason) {
      <form class="mt-xs" [formGroup]="formGroup" (ngSubmit)="onSubmit()">
        <i-fc-textarea
          formControlName="reason"
          label="Reason"
          placeholder="Fill your reason here.."
          [errorMessage]="{
            required: 'Please fill in the reason..'
          }" />
        <button #submitButton class="hidden" type="submit">Submit</button>
      </form>
    }
  </i-dialog>`, isInline: true, dependencies: [{ kind: "component", type: IDialog, selector: "i-dialog", inputs: ["title", "actions"], outputs: ["onOk", "onConfirm", "onSave", "onCustomAction"] }, { kind: "directive", type: NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "component", type: IIcon, selector: "i-icon", inputs: ["icon", "size"] }, { kind: "component", type: IFCTextArea, selector: "i-fc-textarea", inputs: ["label", "placeholder", "readonly", "rows", "errorMessage", "value"] }, { kind: "ngmodule", type: ReactiveFormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.FormGroupDirective, selector: "[formGroup]", inputs: ["formGroup"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }, { kind: "directive", type: i1.FormControlName, selector: "[formControlName]", inputs: ["formControlName", "disabled", "ngModel"], outputs: ["ngModelChange"] }, { kind: "ngmodule", type: FormsModule }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IConfirm, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-confirm',
                    imports: [IDialog, NgClass, IIcon, IFCTextArea, ReactiveFormsModule, FormsModule],
                    template: `<i-dialog
    [actions]="[
      {
        type: 'confirm',
        className: 'w-104'
      },
      {
        type: 'cancel',
        className: 'w-104'
      }
    ]"
    [ngClass]="confirmClass"
    (onConfirm)="submit()">
    @if (data.type === 'information') {
      <i-icon icon="info" size="3xl" />
    }
    @if (data.type === 'success') {
      <i-icon icon="check-circle" size="3xl" />
    }
    @if (data.type === 'warning') {
      <i-icon icon="exclamation" size="3xl" />
    }
    @if (data.type === 'danger') {
      <i-icon icon="x-circle" size="3xl" />
    }
    <h4>{{ data.title }}</h4>
    <p [innerHtml]="data.description"></p>
    @if (data.reason) {
      <form class="mt-xs" [formGroup]="formGroup" (ngSubmit)="onSubmit()">
        <i-fc-textarea
          formControlName="reason"
          label="Reason"
          placeholder="Fill your reason here.."
          [errorMessage]="{
            required: 'Please fill in the reason..'
          }" />
        <button #submitButton class="hidden" type="submit">Submit</button>
      </form>
    }
  </i-dialog>`
                }]
        }], propDecorators: { formGroupDir: [{
                type: ViewChild,
                args: [FormGroupDirective]
            }] } });
class IConfirmService {
    constructor() {
        this.dialog = inject(IDialogService);
    }
    show({ title, description, type, reason }) {
        return this.dialog
            .open(IConfirm, {
            width: '',
            data: {
                title,
                description,
                type,
                reason
            }
        })
            .afterClosed();
    }
    information(title, description) {
        return this.show({ title, description, type: 'information' });
    }
    success(title, description) {
        return this.show({ title, description, type: 'success' });
    }
    warning(title, description, reason) {
        return this.show({ title, description, type: 'warning', reason });
    }
    danger(title, description, reason) {
        return this.show({ title, description, type: 'danger', reason });
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IConfirmService, deps: [], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IConfirmService, providedIn: 'root' }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IConfirmService, decorators: [{
            type: Injectable,
            args: [{
                    providedIn: 'root'
                }]
        }] });
class IDialogModule {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "21.2.18", ngImport: i0, type: IDialogModule, imports: [IDialogContainer, IDialogOutlet, IDialogCloseDirective, IDialog, IAlert, IConfirm], exports: [IDialogContainer, IDialogOutlet, IDialogCloseDirective, IDialog, IAlert, IConfirm] }); }
    static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogModule, imports: [IConfirm] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IDialogModule, decorators: [{
            type: NgModule,
            args: [{
                    imports: [IDialogContainer, IDialogOutlet, IDialogCloseDirective, IDialog, IAlert, IConfirm],
                    exports: [IDialogContainer, IDialogOutlet, IDialogCloseDirective, IDialog, IAlert, IConfirm]
                }]
        }] });

class ITruncatedTooltipDirective {
    constructor() {
        this.enabled = true;
        this.el = inject((ElementRef));
    }
    ngAfterViewInit() {
        if (!this.enabled)
            return;
        const el = this.el.nativeElement;
        const check = () => {
            const truncated = el.scrollWidth > el.clientWidth;
            if (truncated) {
                el.setAttribute('title', el.textContent?.trim() ?? '');
            }
            else {
                el.removeAttribute('title');
            }
        };
        check();
        this.observer = new ResizeObserver(check);
        this.observer.observe(el);
    }
    ngOnDestroy() {
        this.observer?.disconnect();
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ITruncatedTooltipDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "16.1.0", version: "21.2.18", type: ITruncatedTooltipDirective, isStandalone: true, selector: "[truncatedTooltip]", inputs: { enabled: ["truncatedTooltip", "enabled", booleanAttribute] }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ITruncatedTooltipDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: '[truncatedTooltip]',
                    standalone: true,
                }]
        }], propDecorators: { enabled: [{
                type: Input,
                args: [{ alias: 'truncatedTooltip', transform: booleanAttribute }]
            }] } });

class IPaginator {
    constructor() {
        this.length = input(0, ...(ngDevMode ? [{ debugName: "length" }] : /* istanbul ignore next */ []));
        this.pageIndex = input(0, ...(ngDevMode ? [{ debugName: "pageIndex" }] : /* istanbul ignore next */ [])); // 0-based
        this.pageSize = input(10, ...(ngDevMode ? [{ debugName: "pageSize" }] : /* istanbul ignore next */ []));
        this.pageSizeOptions = input([10, 50, 100], ...(ngDevMode ? [{ debugName: "pageSizeOptions" }] : /* istanbul ignore next */ []));
        this.onPageChange = output();
        this._maxVisiblePages = 6;
        this.pageCount = computed(() => Math.max(1, Math.ceil(this.length() / this.pageSize())), ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
        this.pageItems = computed(() => {
            const total = this.pageCount();
            const current = this.pageIndex() + 1;
            const last = total;
            if (total <= this._maxVisiblePages) {
                return this._range(1, last).map((p) => this._pageItem(p, current));
            }
            if (current <= 4) {
                const items = [
                    ...this._range(1, 5).map((p) => this._pageItem(p, current)),
                    { type: 'ellipsis', key: 'e-end' },
                    this._pageItem(last, current),
                ];
                return items;
            }
            if (current >= last - 3) {
                const start = last - 4;
                const items = [
                    this._pageItem(1, current),
                    { type: 'ellipsis', key: 'e-start' },
                    ...this._range(start, last).map((p) => this._pageItem(p, current)),
                ];
                return items;
            }
            const midStart = current - 2;
            const midEnd = current + 1;
            const items = [
                this._pageItem(1, current),
                { type: 'ellipsis', key: 'e-start' },
                ...this._range(midStart, midEnd).map((p) => this._pageItem(p, current)),
                { type: 'ellipsis', key: 'e-end' },
                this._pageItem(last, current),
            ];
            return items;
        }, ...(ngDevMode ? [{ debugName: "pageItems" }] : /* istanbul ignore next */ []));
    }
    trackItem(item) {
        if (item.type === 'ellipsis') {
            return item.key;
        }
        return `p-${item.pageIndex}`;
    }
    _pageItem(pageNumber1Based, current1Based) {
        const idx = pageNumber1Based - 1;
        return {
            type: 'page',
            pageIndex: idx,
            label: String(pageNumber1Based),
            active: pageNumber1Based === current1Based,
        };
    }
    _range(from, to) {
        const out = [];
        for (let i = from; i <= to; i++)
            out.push(i);
        return out;
    }
    emit(pageIndex, pageSize) {
        // clamp, just in case
        const maxIndex = this.pageCount() - 1;
        let clampedIndex = pageIndex;
        if (clampedIndex < 0)
            clampedIndex = 0;
        if (clampedIndex > maxIndex)
            clampedIndex = maxIndex;
        this.onPageChange.emit({
            pageIndex: clampedIndex,
            pageSize: pageSize,
        });
    }
    goToPage(pageIndex) {
        const maxIndex = this.pageCount() - 1;
        const next = Math.max(0, Math.min(maxIndex, pageIndex));
        if (next === this.pageIndex()) {
            return;
        }
        this.emit(next, this.pageSize());
    }
    changePageSize(value) {
        const newSize = Number(value);
        if (!Number.isFinite(newSize) || newSize <= 0) {
            return;
        }
        const oldSize = this.pageSize();
        const firstItemIndex = this.pageIndex() * oldSize;
        const newPageIndex = Math.floor(firstItemIndex / newSize);
        this.emit(newPageIndex, newSize);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IPaginator, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IPaginator, isStandalone: true, selector: "i-paginator", inputs: { length: { classPropertyName: "length", publicName: "length", isSignal: true, isRequired: false, transformFunction: null }, pageIndex: { classPropertyName: "pageIndex", publicName: "pageIndex", isSignal: true, isRequired: false, transformFunction: null }, pageSize: { classPropertyName: "pageSize", publicName: "pageSize", isSignal: true, isRequired: false, transformFunction: null }, pageSizeOptions: { classPropertyName: "pageSizeOptions", publicName: "pageSizeOptions", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onPageChange: "onPageChange" }, host: { classAttribute: "i-paginator" }, ngImport: i0, template: `
    <div class="i-paginator flex align-center gap-md flex-fill">
      <!-- Page size -->
      @for (size of pageSizeOptions(); track size) {
        <i-button size="sm" [disabled]="pageSize() === size" (onClick)="changePageSize(size)">
          {{ size }}
        </i-button>
      }

      <span class="flex-fill"></span>
      <p>
        Page {{ pageIndex() + 1 }} of {{ pageCount() }} ({{ length() }} row{{ length() > 1 ? 's' : '' }})
      </p>

      @if (pageCount() > 1) {
        <!-- Pages -->
        <div class="i-paginator-pages flex align-center gap-xs">
          @for (item of pageItems(); track trackItem(item)) {
            @if (item.type === 'ellipsis') {
              <span aria-hidden="true" class="i-paginator-ellipsis">...</span>
            } @else {
              <i-button size="sm" [disabled]="item.active" (onClick)="goToPage(item.pageIndex)">
                {{ item.label }}
              </i-button>
            }
          }
        </div>
      }
    </div>
  `, isInline: true, dependencies: [{ kind: "component", type: IButton, selector: "i-button", inputs: ["disabled", "loading", "type", "loadingText", "variant", "size", "icon", "routerLink", "queryParams", "fragment", "state", "href", "target", "rel"], outputs: ["onClick"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IPaginator, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-paginator',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [IButton],
                    template: `
    <div class="i-paginator flex align-center gap-md flex-fill">
      <!-- Page size -->
      @for (size of pageSizeOptions(); track size) {
        <i-button size="sm" [disabled]="pageSize() === size" (onClick)="changePageSize(size)">
          {{ size }}
        </i-button>
      }

      <span class="flex-fill"></span>
      <p>
        Page {{ pageIndex() + 1 }} of {{ pageCount() }} ({{ length() }} row{{ length() > 1 ? 's' : '' }})
      </p>

      @if (pageCount() > 1) {
        <!-- Pages -->
        <div class="i-paginator-pages flex align-center gap-xs">
          @for (item of pageItems(); track trackItem(item)) {
            @if (item.type === 'ellipsis') {
              <span aria-hidden="true" class="i-paginator-ellipsis">...</span>
            } @else {
              <i-button size="sm" [disabled]="item.active" (onClick)="goToPage(item.pageIndex)">
                {{ item.label }}
              </i-button>
            }
          }
        </div>
      }
    </div>
  `,
                    host: {
                        class: 'i-paginator',
                    },
                }]
        }], propDecorators: { length: [{ type: i0.Input, args: [{ isSignal: true, alias: "length", required: false }] }], pageIndex: [{ type: i0.Input, args: [{ isSignal: true, alias: "pageIndex", required: false }] }], pageSize: [{ type: i0.Input, args: [{ isSignal: true, alias: "pageSize", required: false }] }], pageSizeOptions: [{ type: i0.Input, args: [{ isSignal: true, alias: "pageSizeOptions", required: false }] }], onPageChange: [{ type: i0.Output, args: ["onPageChange"] }] } });

class IGridDataSource {
    constructor(initialData = [], config = {}) {
        this._renderedData$ = new BehaviorSubject([]);
        this._rawData = [];
        this._filter = '';
        this._recursive = false;
        this._childrenKey = 'children';
        this._sort = null;
        this._paginatorEnabled = true;
        this._pageIndex = 0;
        this._pageSize = 10;
        this._pageSizeOptions = [10, 50, 100];
        this._serverSide = null;
        this.filterPredicate = (data, filter) => {
            if (!filter) {
                return true;
            }
            const target = JSON.stringify(data).toLowerCase();
            return target.includes(filter);
        };
        this.sortAccessor = (data, columnId) => data?.[columnId];
        this._rawData = initialData || [];
        if (config.serverSide) {
            this._serverSide = config.serverSide;
        }
        if (config.filter !== null) {
            this.filter = config.filter;
        }
        this._sort = this._normalizeSort(config.sort ?? null);
        this._applyPaginatorConfig(config.paginator);
        this._update();
    }
    get serverSide() {
        return this._serverSide;
    }
    set serverSide(config) {
        this._serverSide = config;
    }
    _applyPaginatorConfig(config) {
        if (config === false) {
            this._paginatorEnabled = false;
            return;
        }
        this._paginatorEnabled = true;
        if (config && typeof config === 'object') {
            this._pageIndex = config.pageIndex ?? 0;
            this._pageSizeOptions = config.pageSizeOptions ?? this._pageSizeOptions;
            this._pageSize = config.pageSize ?? this._pageSizeOptions[0] ?? 10;
            return;
        }
        this._pageIndex = 0;
        this._pageSizeOptions = [10, 50, 100];
        this._pageSize = 10;
    }
    get paginatorEnabled() {
        return this._paginatorEnabled;
    }
    get pageIndex() {
        return this._pageIndex;
    }
    get pageSize() {
        return this._pageSize;
    }
    get pageSizeOptions() {
        return this._pageSizeOptions;
    }
    set paginator(state) {
        if (!this._paginatorEnabled || !state) {
            return;
        }
        this._pageIndex = state.pageIndex;
        this._pageSize = state.pageSize;
        if (this._serverSide?.onPageChange) {
            this._serverSide.onPageChange({ pageIndex: state.pageIndex, pageSize: state.pageSize });
            return;
        }
        this._update();
    }
    get paginator() {
        if (!this._paginatorEnabled) {
            return null;
        }
        return { pageIndex: this._pageIndex, pageSize: this._pageSize };
    }
    get data() {
        return this._rawData;
    }
    set data(value) {
        this._rawData = value || [];
        this._update();
    }
    setData(rows, options) {
        this._rawData = rows || [];
        if (this._serverSide) {
            if (options?.total !== undefined) {
                this._serverSide.totalRowCount = options.total;
            }
            if (options?.pageIndex !== undefined) {
                this._pageIndex = options.pageIndex;
            }
            if (options?.pageSize !== undefined) {
                this._pageSize = options.pageSize;
            }
        }
        this._update();
    }
    get data$() {
        return this._dataSource$;
    }
    set data$(source) {
        this._externalDataSub?.unsubscribe();
        this._externalDataSub = undefined;
        this._dataSource$ = undefined;
        if (!source) {
            return;
        }
        this._dataSource$ = source;
        this._externalDataSub = source.subscribe((rows) => {
            this.data = rows || [];
        });
    }
    set filter(value) {
        if (!value) {
            this._filter = '';
            this._recursive = false;
            this._childrenKey = 'children';
            if (this._serverSide?.onFilterChange) {
                this._serverSide.onFilterChange('');
                return;
            }
            this._update();
            return;
        }
        if (typeof value === 'string') {
            this._filter = value.toLowerCase().trim();
            this._recursive = false;
            this._childrenKey = 'children';
            if (this._serverSide?.onFilterChange) {
                this._serverSide.onFilterChange(this._filter);
                return;
            }
            this._update();
            return;
        }
        this._filter = (value.text ?? '').toLowerCase().trim();
        this._recursive = value.recursive === true;
        this._childrenKey = (value.key || 'children').trim() || 'children';
        if (this._serverSide?.onFilterChange) {
            this._serverSide.onFilterChange(this._filter);
            return;
        }
        this._update();
    }
    get filter() {
        return this._filter;
    }
    get sort() {
        return this._sort;
    }
    set sort(value) {
        this._sort = this._normalizeSort(value);
        if (this._serverSide?.onSortChange) {
            this._serverSide.onSortChange(this._sort ?? []);
            return;
        }
        this._update();
    }
    get length() {
        if (this._serverSide?.onPageChange) {
            return this._serverSide.totalRowCount;
        }
        return this._rawData.length;
    }
    connect() {
        return this._renderedData$.asObservable();
    }
    disconnect() {
        this._externalDataSub?.unsubscribe();
        this._externalDataSub = undefined;
        this._dataSource$ = undefined;
        if (this._serverSide) {
            return;
        }
        this._renderedData$.complete();
    }
    _rowMatchesFilter(data, filter) {
        if (!filter) {
            return true;
        }
        return this.filterPredicate(data, filter);
    }
    _filterRecursiveArray(nodes, filter) {
        const result = [];
        for (const node of nodes) {
            const pruned = this._filterRecursiveNode(node, filter);
            if (pruned !== null) {
                result.push(pruned);
            }
        }
        return result;
    }
    _filterRecursiveNode(node, filter) {
        const children = Array.isArray(node?.[this._childrenKey]) ? node[this._childrenKey] : [];
        const filteredChildren = this._filterRecursiveArray(children, filter);
        const selfMatches = this._rowMatchesFilter(node, filter);
        if (!selfMatches && filteredChildren.length === 0) {
            return null;
        }
        const clone = { ...node };
        if (filteredChildren.length) {
            clone[this._childrenKey] = filteredChildren;
        }
        else {
            if (Object.prototype.hasOwnProperty.call(clone, this._childrenKey)) {
                delete clone[this._childrenKey];
            }
        }
        return clone;
    }
    _normalizeSort(sort) {
        if (!sort) {
            return null;
        }
        const arr = Array.isArray(sort) ? sort : [sort];
        const cleaned = arr.filter((s) => !!s && typeof s.active === 'string' && (s.direction === 'asc' || s.direction === 'desc'));
        return cleaned.length ? cleaned : null;
    }
    _update() {
        let data = [...this._rawData];
        const ss = this._serverSide;
        if (!ss?.onFilterChange && this._filter) {
            const f = this._filter;
            if (this._recursive) {
                data = this._filterRecursiveArray(data, f);
            }
            else {
                data = data.filter((row) => this.filterPredicate(row, f));
            }
        }
        if (!ss?.onSortChange && this._sort && this._sort.length > 0) {
            const sorts = [...this._sort];
            data.sort((a, b) => {
                for (const sort of sorts) {
                    const { active, direction } = sort;
                    if (!active || !direction) {
                        continue;
                    }
                    const dir = direction === 'asc' ? 1 : -1;
                    const aValue = (this.sortAccessor(a, active) ?? null);
                    const bValue = (this.sortAccessor(b, active) ?? null);
                    if (aValue === null && bValue === null) {
                        continue;
                    }
                    if (aValue === null) {
                        return -1 * dir;
                    }
                    if (bValue === null) {
                        return 1 * dir;
                    }
                    if (aValue < bValue)
                        return -1 * dir;
                    if (aValue > bValue)
                        return 1 * dir;
                }
                return 0;
            });
        }
        if (this._paginatorEnabled && !ss?.onPageChange) {
            const start = this._pageIndex * this._pageSize;
            data = data.slice(start, start + this._pageSize);
        }
        this._renderedData$.next(data);
    }
}
class IGridHeaderCellDefDirective {
    constructor() {
        this.template = inject((TemplateRef));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderCellDefDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.18", type: IGridHeaderCellDefDirective, isStandalone: true, selector: "[iHeaderCellDef]", ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderCellDefDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: '[iHeaderCellDef]'
                }]
        }] });
class IGridCellDefDirective {
    constructor() {
        this.template = inject((TemplateRef));
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridCellDefDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.18", type: IGridCellDefDirective, isStandalone: true, selector: "[iCellDef]", ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridCellDefDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: '[iCellDef]'
                }]
        }] });
class IGridRowDefDirective {
    constructor() {
        this.iRowDefExpandSingle = false;
        this.template = inject((TemplateRef));
        this.vcr = inject(ViewContainerRef);
    }
    ngOnInit() {
        this.vcr.clear();
    }
    static ngTemplateContextGuard(_dir, _ctx) {
        return true;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridRowDefDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.18", type: IGridRowDefDirective, isStandalone: true, selector: "[iRowDef]", inputs: { iRowDefExpandSingle: "iRowDefExpandSingle" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridRowDefDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: '[iRowDef]'
                }]
        }], propDecorators: { iRowDefExpandSingle: [{
                type: Input
            }] } });
class IGridExpandableRow {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridExpandableRow, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: IGridExpandableRow, isStandalone: true, selector: "i-grid-expandable-row", host: { attributes: { "role": "row" }, classAttribute: "i-grid-expandable-row flex" }, ngImport: i0, template: `<ng-content />`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridExpandableRow, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid-expandable-row',
                    template: `<ng-content />`,
                    host: {
                        class: 'i-grid-expandable-row flex',
                        role: 'row'
                    }
                }]
        }] });
class IGridHeaderRowDirective {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderRowDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.18", type: IGridHeaderRowDirective, isStandalone: true, selector: "i-grid-header-row", host: { attributes: { "role": "row" }, classAttribute: "i-grid-header-row" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderRowDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'i-grid-header-row',
                    host: {
                        class: 'i-grid-header-row',
                        role: 'row'
                    }
                }]
        }] });
class IGridRowDirective {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridRowDirective, deps: [], target: i0.ɵɵFactoryTarget.Directive }); }
    static { this.ɵdir = i0.ɵɵngDeclareDirective({ minVersion: "14.0.0", version: "21.2.18", type: IGridRowDirective, isStandalone: true, selector: "i-grid-row", host: { attributes: { "role": "row" }, classAttribute: "i-grid-row" }, ngImport: i0 }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridRowDirective, decorators: [{
            type: Directive,
            args: [{
                    selector: 'i-grid-row',
                    host: {
                        class: 'i-grid-row',
                        role: 'row'
                    }
                }]
        }] });
class IGridHeaderCellGroup {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderCellGroup, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: IGridHeaderCellGroup, isStandalone: true, selector: "i-grid-header-cell-group", host: { attributes: { "role": "presentation" }, classAttribute: "i-grid-header-cell-group" }, ngImport: i0, template: `<ng-content />`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderCellGroup, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid-header-cell-group',
                    template: `<ng-content />`,
                    host: {
                        class: 'i-grid-header-cell-group',
                        role: 'presentation'
                    }
                }]
        }] });
class IGridHeaderCellGroupColumns {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderCellGroupColumns, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: IGridHeaderCellGroupColumns, isStandalone: true, selector: "i-grid-header-cell-group-columns", host: { attributes: { "role": "presentation" }, classAttribute: "i-grid-header-cell-group-columns" }, ngImport: i0, template: `<ng-content />`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderCellGroupColumns, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid-header-cell-group-columns',
                    template: `<ng-content />`,
                    host: {
                        class: 'i-grid-header-cell-group-columns',
                        role: 'presentation'
                    }
                }]
        }] });
class IGridColumn {
    constructor() {
        this.title = '';
        this.sortable = true;
        this.resizable = true;
        this.freeze = false;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridColumn, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "16.1.0", version: "21.2.18", type: IGridColumn, isStandalone: true, selector: "i-grid-column", inputs: { fieldName: "fieldName", title: "title", sortable: "sortable", resizable: "resizable", width: "width", freeze: ["freeze", "freeze", booleanAttribute] }, queries: [{ propertyName: "headerDef", first: true, predicate: IGridHeaderCellDefDirective, descendants: true, read: TemplateRef }, { propertyName: "cellDef", first: true, predicate: IGridCellDefDirective, descendants: true, read: TemplateRef }], ngImport: i0, template: '', isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridColumn, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid-column',
                    template: ''
                }]
        }], propDecorators: { fieldName: [{
                type: Input,
                args: [{ required: true }]
            }], title: [{
                type: Input
            }], sortable: [{
                type: Input
            }], resizable: [{
                type: Input
            }], width: [{
                type: Input
            }], freeze: [{
                type: Input,
                args: [{ transform: booleanAttribute }]
            }], headerDef: [{
                type: ContentChild,
                args: [IGridHeaderCellDefDirective, { read: TemplateRef }]
            }], cellDef: [{
                type: ContentChild,
                args: [IGridCellDefDirective, { read: TemplateRef }]
            }] } });
class IGridCustomColumn {
    constructor() {
        this.title = '';
        this.sortable = false;
        this.resizable = true;
        this.freeze = false;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridCustomColumn, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "16.1.0", version: "21.2.18", type: IGridCustomColumn, isStandalone: true, selector: "i-grid-custom-column", inputs: { title: "title", sortable: "sortable", resizable: "resizable", width: "width", freeze: ["freeze", "freeze", booleanAttribute] }, queries: [{ propertyName: "headerDef", first: true, predicate: IGridHeaderCellDefDirective, descendants: true, read: TemplateRef }, { propertyName: "cellDef", first: true, predicate: IGridCellDefDirective, descendants: true, read: TemplateRef }], ngImport: i0, template: '', isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridCustomColumn, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid-custom-column',
                    template: ''
                }]
        }], propDecorators: { title: [{
                type: Input
            }], sortable: [{
                type: Input
            }], resizable: [{
                type: Input
            }], width: [{
                type: Input
            }], freeze: [{
                type: Input,
                args: [{ transform: booleanAttribute }]
            }], headerDef: [{
                type: ContentChild,
                args: [IGridHeaderCellDefDirective, { read: TemplateRef }]
            }], cellDef: [{
                type: ContentChild,
                args: [IGridCellDefDirective, { read: TemplateRef }]
            }] } });
class IGridColumnGroup {
    constructor() {
        this.title = '';
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridColumnGroup, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: IGridColumnGroup, isStandalone: true, selector: "i-grid-column-group", inputs: { title: "title" }, queries: [{ propertyName: "columns", predicate: IGridColumn }, { propertyName: "customColumns", predicate: IGridCustomColumn }], ngImport: i0, template: '', isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridColumnGroup, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid-column-group',
                    template: ''
                }]
        }], propDecorators: { title: [{
                type: Input
            }], columns: [{
                type: ContentChildren,
                args: [IGridColumn]
            }], customColumns: [{
                type: ContentChildren,
                args: [IGridCustomColumn]
            }] } });
class IGridCell {
    constructor() {
        this.hostDataColumn = inject((IGridColumn), { optional: true, host: true });
        this.hostCustomColumn = inject((IGridCustomColumn), {
            optional: true,
            host: true
        });
        this.grid = inject(forwardRef(() => IGrid), {
            optional: true
        });
    }
    get _column() {
        return this.column ?? this.hostDataColumn ?? this.hostCustomColumn ?? null;
    }
    get flex() {
        if (typeof this.fixedWidth === 'number') {
            return `0 0 ${this.fixedWidth}px`;
        }
        const col = this._column;
        if (!this.grid || !col) {
            return '1 1 0';
        }
        return this.grid.getColumnFlex(col);
    }
    get _isFrozen() {
        return !!this.grid && !!this._column && this.grid.isColumnFrozen(this._column);
    }
    get frozenClass() {
        return this._isFrozen;
    }
    get stickyPosition() {
        return this._isFrozen ? 'sticky' : null;
    }
    get stickyLeft() {
        if (!this._isFrozen || !this.grid || !this._column) {
            return null;
        }
        return this.grid.getColumnStickyLeft(this._column);
    }
    get stickyZ() {
        return this._isFrozen ? 2 : null;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridCell, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: IGridCell, isStandalone: true, selector: "i-grid-cell", inputs: { column: "column", fixedWidth: "fixedWidth" }, host: { attributes: { "role": "cell" }, properties: { "style.flex": "this.flex", "class.i-grid-cell--frozen": "this.frozenClass", "style.position": "this.stickyPosition", "style.left.px": "this.stickyLeft", "style.zIndex": "this.stickyZ" }, classAttribute: "i-grid-cell" }, ngImport: i0, template: ` <ng-content /> `, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridCell, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid-cell',
                    host: {
                        class: 'i-grid-cell',
                        role: 'cell'
                    },
                    template: ` <ng-content /> `
                }]
        }], propDecorators: { column: [{
                type: Input
            }], fixedWidth: [{
                type: Input
            }], flex: [{
                type: HostBinding,
                args: ['style.flex']
            }], frozenClass: [{
                type: HostBinding,
                args: ['class.i-grid-cell--frozen']
            }], stickyPosition: [{
                type: HostBinding,
                args: ['style.position']
            }], stickyLeft: [{
                type: HostBinding,
                args: ['style.left.px']
            }], stickyZ: [{
                type: HostBinding,
                args: ['style.zIndex']
            }] } });
class IGridHeaderCell {
    constructor() {
        this._isResizing = false;
        this._startX = 0;
        this._startWidth = 0;
        this._minWidth = 50;
        this.el = inject(ElementRef);
        this.grid = inject(forwardRef(() => IGrid), {
            optional: true
        });
        this.hostDataColumn = inject((IGridColumn), { optional: true, host: true });
        this.hostCustomColumn = inject((IGridCustomColumn), {
            optional: true,
            host: true
        });
    }
    get _column() {
        return this.column ?? this.hostDataColumn ?? this.hostCustomColumn ?? null;
    }
    get _columnId() {
        const col = this._column;
        return col?.fieldName ?? null;
    }
    get _direction() {
        if (!this.grid || !this._columnId) {
            return '';
        }
        return this.grid.getColumnDirection(this._columnId);
    }
    get _sortableFlag() {
        const col = this._column;
        if (!col) {
            return false;
        }
        return col.sortable !== false && !!col.fieldName;
    }
    get resizable() {
        const col = this._column;
        if (!col) {
            return false;
        }
        return col.resizable !== false;
    }
    get flex() {
        if (typeof this.fixedWidth === 'number') {
            return `0 0 ${this.fixedWidth}px`;
        }
        const col = this._column;
        if (!this.grid || !col) {
            return '1 1 0';
        }
        return this.grid.getColumnFlex(col);
    }
    get sortable() {
        return !!this.grid && !!this._columnId && this._sortableFlag;
    }
    get isSorted() {
        return this._direction !== '';
    }
    get isSortedAsc() {
        return this._direction === 'asc';
    }
    get isSortedDesc() {
        return this._direction === 'desc';
    }
    get isResizableClass() {
        return this.resizable;
    }
    get showIcon() {
        return this.sortable && this._direction !== '';
    }
    get iconName() {
        return this._direction === 'asc' ? 'sort-asc' : 'sort-dsc';
    }
    get _isFrozen() {
        return !!this.grid && !!this._column && this.grid.isColumnFrozen(this._column);
    }
    get frozenClass() {
        return this._isFrozen;
    }
    get stickyPosition() {
        return this._isFrozen ? 'sticky' : null;
    }
    get stickyLeft() {
        if (!this._isFrozen || !this.grid || !this._column) {
            return null;
        }
        return this.grid.getColumnStickyLeft(this._column);
    }
    get stickyZ() {
        if (!this._isFrozen || !this.grid || !this._column) {
            return null;
        }
        return this.grid.getFrozenColumnZ(this._column);
    }
    onClick() {
        if (this._isResizing) {
            return;
        }
        const col = this._column;
        if (!this.grid || !this._sortableFlag || !col) {
            return;
        }
        this.grid.sort(col);
    }
    onResizeMouseDown(event) {
        const col = this._column;
        if (!this.grid || !col || !this.resizable) {
            return;
        }
        event.stopPropagation();
        event.preventDefault();
        this._isResizing = true;
        this._startX = event.clientX;
        const currentWidth = this.grid.getColumnWidth(col) ?? this.el.nativeElement.offsetWidth;
        this._startWidth = currentWidth;
    }
    onDocumentMouseMove(event) {
        const col = this._column;
        if (!this._isResizing || !this.grid || !col) {
            return;
        }
        const delta = event.clientX - this._startX;
        let newWidth = this._startWidth + delta;
        if (newWidth < this._minWidth) {
            newWidth = this._minWidth;
        }
        this.grid.setColumnWidth(col, newWidth);
    }
    onDocumentMouseUp() {
        if (!this._isResizing) {
            return;
        }
        setTimeout(() => {
            this._isResizing = false;
        }, 0);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderCell, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IGridHeaderCell, isStandalone: true, selector: "i-grid-header-cell", inputs: { column: "column", fixedWidth: "fixedWidth" }, host: { attributes: { "role": "columnheader" }, listeners: { "click": "onClick()", "document:mousemove": "onDocumentMouseMove($event)", "document:mouseup": "onDocumentMouseUp()" }, properties: { "style.flex": "this.flex", "class.i-grid-header-cell--sortable": "this.sortable", "class.i-grid-header-cell--sorted": "this.isSorted", "class.i-grid-header-cell--sorted-asc": "this.isSortedAsc", "class.i-grid-header-cell--sorted-desc": "this.isSortedDesc", "class.i-grid-header-cell--resizable": "this.isResizableClass", "class.i-grid-header-cell--frozen": "this.frozenClass", "style.position": "this.stickyPosition", "style.left.px": "this.stickyLeft", "style.zIndex": "this.stickyZ" }, classAttribute: "i-grid-header-cell" }, ngImport: i0, template: `
    <span class="i-grid-header-cell__content" truncatedTooltip>
      <ng-content />
    </span>

    @if (showIcon) {
      <span class="i-grid-header-cell__icon">
        <i-icon size="sm" [icon]="iconName" />
      </span>
    }

    <span class="i-grid-header-cell__resize-handle" (mousedown)="onResizeMouseDown($event)"> </span>
  `, isInline: true, dependencies: [{ kind: "component", type: IIcon, selector: "i-icon", inputs: ["icon", "size"] }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridHeaderCell, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid-header-cell',
                    imports: [IIcon],
                    template: `
    <span class="i-grid-header-cell__content" truncatedTooltip>
      <ng-content />
    </span>

    @if (showIcon) {
      <span class="i-grid-header-cell__icon">
        <i-icon size="sm" [icon]="iconName" />
      </span>
    }

    <span class="i-grid-header-cell__resize-handle" (mousedown)="onResizeMouseDown($event)"> </span>
  `,
                    host: {
                        class: 'i-grid-header-cell',
                        role: 'columnheader'
                    }
                }]
        }], propDecorators: { column: [{
                type: Input
            }], fixedWidth: [{
                type: Input
            }], flex: [{
                type: HostBinding,
                args: ['style.flex']
            }], sortable: [{
                type: HostBinding,
                args: ['class.i-grid-header-cell--sortable']
            }], isSorted: [{
                type: HostBinding,
                args: ['class.i-grid-header-cell--sorted']
            }], isSortedAsc: [{
                type: HostBinding,
                args: ['class.i-grid-header-cell--sorted-asc']
            }], isSortedDesc: [{
                type: HostBinding,
                args: ['class.i-grid-header-cell--sorted-desc']
            }], isResizableClass: [{
                type: HostBinding,
                args: ['class.i-grid-header-cell--resizable']
            }], frozenClass: [{
                type: HostBinding,
                args: ['class.i-grid-header-cell--frozen']
            }], stickyPosition: [{
                type: HostBinding,
                args: ['style.position']
            }], stickyLeft: [{
                type: HostBinding,
                args: ['style.left.px']
            }], stickyZ: [{
                type: HostBinding,
                args: ['style.zIndex']
            }], onClick: [{
                type: HostListener,
                args: ['click']
            }], onDocumentMouseMove: [{
                type: HostListener,
                args: ['document:mousemove', ['$event']]
            }], onDocumentMouseUp: [{
                type: HostListener,
                args: ['document:mouseup']
            }] } });
class IGridViewport {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridViewport, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: IGridViewport, isStandalone: true, selector: "i-grid-viewport", host: { classAttribute: "i-grid-viewport" }, ngImport: i0, template: `<ng-content />`, isInline: true }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridViewport, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid-viewport',
                    template: `<ng-content />`,
                    host: {
                        class: 'i-grid-viewport'
                    }
                }]
        }] });
class IGrid {
    constructor() {
        this.selectionMode = false;
        this.tree = null;
        this.treeIndent = 16;
        this.treeInitialExpandLevel = null;
        this.showNumberColumn = true;
        this.sortMode = 'multi';
        this.onSelectionChange = new EventEmitter();
        this.onRowClick = new EventEmitter();
        this.onRowExpandChange = new EventEmitter();
        this.onExpandedRowsChange = new EventEmitter();
        this.onServerSortChange = new EventEmitter();
        this.onServerPageChange = new EventEmitter();
        this.onServerFilterChange = new EventEmitter();
        this.columns = [];
        this.headerItems = [];
        this.renderedData = [];
        this.currentFilterText = '';
        this.sortStates = [];
        this._columnWidths = new Map();
        this._selection = new Set();
        this._expanded = new Set();
        this._id = Math.random().toString(36).slice(2);
        this._defaultColumnWidth = 200;
        this.selectionColumnWidth = 32;
        this.numberColumnWidth = 60;
        this.expandColumnWidth = 32;
        this._treeMeta = new Map();
        this._treeRoots = [];
    }
    get showNumberColumnEffective() {
        if (this.treeEnabled) {
            return false;
        }
        return this.showNumberColumn;
    }
    get hasExpandableRow() {
        return !!this.expandableRowDef?.template;
    }
    get numberColumn() {
        if (!this._numberColumnInternal) {
            this._numberColumnInternal = {
                title: 'No.',
                sortable: false,
                resizable: true,
                width: this.numberColumnWidth,
                freeze: false,
                isAuto: false
            };
        }
        return this._numberColumnInternal;
    }
    expandRow(row) {
        this._setExpanded(row, true);
    }
    collapseRow(row) {
        this._setExpanded(row, false);
    }
    toggleRowExpanded(row) {
        this._setExpanded(row, !this.isRowExpanded(row));
    }
    isRowExpanded(row) {
        return this._expanded.has(row);
    }
    getExpandedRows() {
        return Array.from(this._expanded);
    }
    expandAll() {
        if (!this.hasExpandableRow) {
            return;
        }
        const expandSingle = !!this.expandableRowDef?.iRowDefExpandSingle;
        if (expandSingle) {
            const first = this.renderedData[0];
            const prev = Array.from(this._expanded);
            this._expanded.clear();
            prev.forEach((r) => this.onRowExpandChange.emit({ row: r, expanded: false }));
            if (first) {
                this._expanded.add(first);
                this.onRowExpandChange.emit({ row: first, expanded: true });
            }
            this.onExpandedRowsChange.emit(this.getExpandedRows());
            return;
        }
        const before = new Set(this._expanded);
        for (const row of this.renderedData) {
            this._expanded.add(row);
        }
        for (const row of this.renderedData) {
            if (!before.has(row)) {
                this.onRowExpandChange.emit({ row, expanded: true });
            }
        }
        this.onExpandedRowsChange.emit(this.getExpandedRows());
    }
    collapseAll() {
        if (!this.hasExpandableRow) {
            return;
        }
        const prev = Array.from(this._expanded);
        this._expanded.clear();
        prev.forEach((row) => this.onRowExpandChange.emit({ row, expanded: false }));
        this.onExpandedRowsChange.emit(this.getExpandedRows());
    }
    get allVisibleExpanded() {
        if (!this.hasExpandableRow || !this.renderedData.length) {
            return false;
        }
        return this.renderedData.every((row) => this._expanded.has(row));
    }
    onToggleAllExpanded() {
        if (!this.hasExpandableRow) {
            return;
        }
        const shouldExpand = !this.allVisibleExpanded;
        if (shouldExpand) {
            this.expandAll();
        }
        else {
            this.collapseAll();
        }
    }
    onExpandToggle(row, event) {
        event?.stopPropagation();
        this.toggleRowExpanded(row);
    }
    _setExpanded(row, expanded) {
        if (!this.hasExpandableRow) {
            return;
        }
        const all = this._getAllDataRows();
        if (all.length) {
            const valid = new Set(all);
            if (!valid.has(row)) {
                return;
            }
        }
        const expandSingle = !!this.expandableRowDef?.iRowDefExpandSingle;
        const wasExpanded = this._expanded.has(row);
        if (expanded === wasExpanded) {
            return;
        }
        if (expanded) {
            if (expandSingle) {
                const prev = Array.from(this._expanded).filter((r) => r !== row);
                this._expanded.clear();
                prev.forEach((r) => this.onRowExpandChange.emit({ row: r, expanded: false }));
            }
            this._expanded.add(row);
            this.onRowExpandChange.emit({ row, expanded: true });
        }
        else {
            this._expanded.delete(row);
            this.onRowExpandChange.emit({ row, expanded: false });
        }
        this.onExpandedRowsChange.emit(this.getExpandedRows());
    }
    get treeEnabled() {
        return this.tree !== null && this.tree !== false;
    }
    get treeChildrenKey() {
        if (!this.treeEnabled) {
            return 'children';
        }
        if (this.tree === true) {
            return 'children';
        }
        if (typeof this.tree === 'string') {
            const t = this.tree.trim();
            if (!t || t === 'true') {
                return 'children';
            }
            return t;
        }
        return 'children';
    }
    _getInitialExpandLevelInternal() {
        if (!this.treeEnabled) {
            return null;
        }
        if (this.treeInitialExpandLevel === null) {
            return null;
        }
        const n = Number(this.treeInitialExpandLevel);
        if (!Number.isFinite(n) || n <= 0) {
            return null;
        }
        return n - 1;
    }
    _shouldRowStartExpanded(level, hasChildren) {
        if (!hasChildren) {
            return false;
        }
        const max = this._getInitialExpandLevelInternal();
        if (max === null) {
            return false;
        }
        return level <= max;
    }
    _getTreeChildren(row) {
        if (!this.treeEnabled || !row) {
            return [];
        }
        const anyRow = row;
        const value = anyRow?.[this.treeChildrenKey];
        return Array.isArray(value) ? value : [];
    }
    _getTreeDescendants(row) {
        const result = [];
        const visit = (r) => {
            const children = this._getTreeChildren(r);
            for (const child of children) {
                result.push(child);
                visit(child);
            }
        };
        visit(row);
        return result;
    }
    _buildTreeMeta(data) {
        this._treeMeta.clear();
        this._treeRoots = [];
        if (!Array.isArray(data)) {
            return;
        }
        const visit = (row, level, parent) => {
            const children = this._getTreeChildren(row);
            const hasChildren = children.length > 0;
            const expanded = this._shouldRowStartExpanded(level, hasChildren);
            if (parent === null) {
                this._treeRoots.push(row);
            }
            this._treeMeta.set(row, { level, parent, hasChildren, expanded });
            children.forEach((child) => visit(child, level + 1, row));
        };
        data.forEach((root) => visit(root, 0, null));
    }
    _rebuildTreeRendered() {
        if (!this.treeEnabled) {
            return;
        }
        const result = [];
        const appendVisible = (row) => {
            result.push(row);
            const meta = this._treeMeta.get(row);
            if (!meta?.expanded) {
                return;
            }
            const children = this._getTreeChildren(row);
            for (const child of children) {
                appendVisible(child);
            }
        };
        for (const root of this._treeRoots) {
            appendVisible(root);
        }
        this.renderedData = result;
        this._reconcileSelectionWithData();
        this._reconcileExpandedWithData();
        this._updateCurrentFilterText();
    }
    getRowLevel(row) {
        if (!this.treeEnabled) {
            return 0;
        }
        return this._treeMeta.get(row)?.level ?? 0;
    }
    getTreeIndentPx(row) {
        return this.getRowLevel(row) * this.treeIndent;
    }
    hasChildren(row) {
        if (!this.treeEnabled) {
            return false;
        }
        return this._treeMeta.get(row)?.hasChildren ?? false;
    }
    isExpanded(row) {
        if (!this.treeEnabled) {
            return false;
        }
        return this._treeMeta.get(row)?.expanded ?? false;
    }
    get allTreeExpanded() {
        if (!this.treeEnabled || !this._treeRoots.length) {
            return false;
        }
        for (const meta of this._treeMeta.values()) {
            if (meta.hasChildren && !meta.expanded) {
                return false;
            }
        }
        return true;
    }
    get anyTreeExpanded() {
        if (!this.treeEnabled || !this._treeRoots.length) {
            return false;
        }
        return this._treeRoots.some((r) => {
            const meta = this._treeMeta.get(r);
            return !!meta?.hasChildren && !!meta?.expanded;
        });
    }
    onToggleAllTree() {
        if (!this.treeEnabled) {
            return;
        }
        const shouldExpand = !this.allTreeExpanded;
        this._treeMeta.forEach((meta) => {
            if (meta.hasChildren) {
                meta.expanded = shouldExpand;
            }
        });
        this._rebuildTreeRendered();
    }
    toggleRow(row) {
        if (!this.treeEnabled) {
            return;
        }
        const meta = this._treeMeta.get(row);
        if (!meta || !meta.hasChildren) {
            return;
        }
        meta.expanded = !meta.expanded;
        this._rebuildTreeRendered();
    }
    onTreeToggle(row, event) {
        event?.stopPropagation();
        this.toggleRow(row);
    }
    _getTreeHostFieldName() {
        const wanted = (this.treeColumn ?? '').trim();
        if (wanted) {
            const match = this.columns.find((c) => !!c.fieldName && c.fieldName === wanted);
            if (match?.fieldName) {
                return match.fieldName;
            }
        }
        const firstData = this.columns.find((c) => !!c.fieldName);
        return firstData?.fieldName ?? null;
    }
    isTreeHostColumn(col) {
        if (!this.treeEnabled) {
            return false;
        }
        const host = this._getTreeHostFieldName();
        if (!host) {
            return false;
        }
        return !!col.fieldName && col.fieldName === host;
    }
    isRowSelected(row) {
        return this._selection.has(row);
    }
    getRowChecked(row) {
        if (!this.treeEnabled) {
            return this.isRowSelected(row);
        }
        const descendants = this._getTreeDescendants(row);
        if (!descendants.length) {
            return this.isRowSelected(row);
        }
        const total = descendants.length;
        const selectedChildren = descendants.filter((child) => this._selection.has(child)).length;
        const allChildrenSelected = total > 0 && selectedChildren === total;
        const anyChildrenSelected = selectedChildren > 0;
        if (allChildrenSelected && this._selection.has(row)) {
            return true;
        }
        if (anyChildrenSelected && !allChildrenSelected) {
            return false;
        }
        return this._selection.has(row);
    }
    getRowIndeterminate(row) {
        if (!this.treeEnabled) {
            return false;
        }
        const descendants = this._getTreeDescendants(row);
        if (!descendants.length) {
            return false;
        }
        const total = descendants.length;
        const selectedChildren = descendants.filter((child) => this._selection.has(child)).length;
        const allChildrenSelected = total > 0 && selectedChildren === total;
        const anyChildrenSelected = selectedChildren > 0;
        return anyChildrenSelected && !allChildrenSelected;
    }
    get selectedRows() {
        return Array.from(this._selection);
    }
    get allVisibleSelected() {
        if (!this.selectionMode || !this.renderedData.length) {
            return false;
        }
        return this.renderedData.every((row) => this.getRowChecked(row));
    }
    get someVisibleSelected() {
        if (!this.selectionMode || !this.renderedData.length) {
            return false;
        }
        const anySelected = this.renderedData.some((row) => this.getRowChecked(row) || this.getRowIndeterminate(row));
        return anySelected && !this.allVisibleSelected;
    }
    _emitSelectionChange(lastChanged) {
        if (!this.selectionMode) {
            return;
        }
        this.onSelectionChange.emit({ selected: this.selectedRows, lastChanged });
    }
    _selectSingle(row) {
        this._selection.clear();
        this._selection.add(row);
        this._emitSelectionChange(row);
    }
    _toggleMultiple(row) {
        if (this._selection.has(row)) {
            this._selection.delete(row);
        }
        else {
            this._selection.add(row);
        }
        this._emitSelectionChange(row);
    }
    _setBranchSelection(row, selected) {
        if (!this.treeEnabled) {
            if (selected) {
                this._selection.add(row);
            }
            else {
                this._selection.delete(row);
            }
            return;
        }
        const allRows = [row, ...this._getTreeDescendants(row)];
        if (selected) {
            allRows.forEach((r) => this._selection.add(r));
        }
        else {
            allRows.forEach((r) => this._selection.delete(r));
        }
    }
    _syncSelectionUpwardsFrom(row) {
        if (!this.treeEnabled) {
            return;
        }
        let current = this._treeMeta.get(row)?.parent ?? null;
        while (current) {
            const descendants = this._getTreeDescendants(current);
            if (!descendants.length) {
                current = this._treeMeta.get(current)?.parent ?? null;
                continue;
            }
            const total = descendants.length;
            const selectedChildren = descendants.filter((child) => this._selection.has(child)).length;
            if (selectedChildren === 0) {
                this._selection.delete(current);
            }
            else if (selectedChildren === total) {
                this._selection.add(current);
            }
            else {
                this._selection.delete(current);
            }
            current = this._treeMeta.get(current)?.parent ?? null;
        }
    }
    onRowSelectionToggle(row) {
        if (!this.selectionMode) {
            return;
        }
        if (this.selectionMode === 'single') {
            this._selectSingle(row);
            return;
        }
        if (this.treeEnabled) {
            const hasChild = this.hasChildren(row);
            if (hasChild) {
                const currentlyChecked = this.getRowChecked(row);
                this._setBranchSelection(row, !currentlyChecked);
            }
            else {
                if (this._selection.has(row)) {
                    this._selection.delete(row);
                }
                else {
                    this._selection.add(row);
                }
            }
            this._syncSelectionUpwardsFrom(row);
            this._emitSelectionChange(row);
        }
        else {
            this._toggleMultiple(row);
        }
    }
    onToggleAllVisible() {
        if (this.selectionMode !== 'multiple') {
            return;
        }
        const shouldSelect = !this.allVisibleSelected;
        if (this.treeEnabled) {
            const roots = [...this._treeRoots];
            roots.forEach((row) => {
                this._setBranchSelection(row, shouldSelect);
                this._syncSelectionUpwardsFrom(row);
            });
        }
        else {
            if (shouldSelect) {
                this.renderedData.forEach((row) => this._selection.add(row));
            }
            else {
                this.renderedData.forEach((row) => this._selection.delete(row));
            }
        }
        this._emitSelectionChange(null);
    }
    clearSelection() {
        this._selection.clear();
        this._emitSelectionChange(null);
    }
    _reconcileSelectionWithData() {
        if (!this.selectionMode) {
            return;
        }
        const all = this._getAllDataRows();
        if (!all.length) {
            if (this._selection.size) {
                this._selection.clear();
                this._emitSelectionChange(null);
            }
            return;
        }
        const validSet = new Set(all);
        const newSelection = new Set();
        this._selection.forEach((row) => {
            if (validSet.has(row)) {
                newSelection.add(row);
            }
        });
        if (newSelection.size !== this._selection.size) {
            this._selection = newSelection;
            this._emitSelectionChange(null);
        }
    }
    _reconcileExpandedWithData() {
        if (!this.hasExpandableRow) {
            return;
        }
        const all = this._getAllDataRows();
        if (!all.length) {
            if (this._expanded.size) {
                const prev = Array.from(this._expanded);
                this._expanded.clear();
                prev.forEach((r) => this.onRowExpandChange.emit({ row: r, expanded: false }));
                this.onExpandedRowsChange.emit(this.getExpandedRows());
            }
            return;
        }
        const validSet = new Set(all);
        const prev = new Set(this._expanded);
        const next = new Set();
        this._expanded.forEach((row) => {
            if (validSet.has(row)) {
                next.add(row);
            }
        });
        prev.forEach((row) => {
            if (!next.has(row)) {
                this.onRowExpandChange.emit({ row, expanded: false });
            }
        });
        if (next.size !== this._expanded.size) {
            this._expanded = next;
            this.onExpandedRowsChange.emit(this.getExpandedRows());
        }
    }
    _getAllDataRows() {
        if (this.treeEnabled && this._treeRoots.length) {
            const result = [];
            const visit = (row) => {
                result.push(row);
                this._getTreeChildren(row).forEach(visit);
            };
            this._treeRoots.forEach(visit);
            return result;
        }
        if (this.dataSource instanceof IGridDataSource) {
            return this.dataSource.data;
        }
        if (Array.isArray(this.dataSource)) {
            return this.dataSource;
        }
        return [];
    }
    getColumnDirection(columnId) {
        const found = this.sortStates.find((s) => s.active === columnId);
        return found ? found.direction : '';
    }
    sort(column) {
        if (!(this.dataSource instanceof IGridDataSource)) {
            return;
        }
        const columnId = column.fieldName;
        if (!columnId) {
            return;
        }
        const index = this.sortStates.findIndex((s) => s.active === columnId);
        if (this.sortMode === 'single') {
            if (index !== -1) {
                const current = this.sortStates[index];
                if (current.direction === 'asc') {
                    this.sortStates = [{ active: columnId, direction: 'desc' }];
                }
                else if (current.direction === 'desc') {
                    this.sortStates = [];
                }
                else {
                    this.sortStates = [{ active: columnId, direction: 'asc' }];
                }
            }
            else {
                this.sortStates = [{ active: columnId, direction: 'asc' }];
            }
        }
        else {
            if (index === -1) {
                this.sortStates.push({ active: columnId, direction: 'asc' });
            }
            else {
                const current = this.sortStates[index];
                if (current.direction === 'asc') {
                    current.direction = 'desc';
                }
                else if (current.direction === 'desc') {
                    this.sortStates.splice(index, 1);
                }
                else {
                    current.direction = 'asc';
                }
            }
        }
        this._applySortToDataSource();
    }
    _applySortToDataSource() {
        if (!(this.dataSource instanceof IGridDataSource)) {
            return;
        }
        if (!this.sortStates.length) {
            this.dataSource.sort = null;
            this.onServerSortChange.emit([]);
            return;
        }
        this.dataSource.sort = this.sortStates.map((s) => ({
            active: s.active,
            direction: s.direction
        }));
        this.onServerSortChange.emit([...this.sortStates]);
    }
    getColumnWidth(column) {
        const override = this._columnWidths.get(column);
        if (typeof override === 'number') {
            return override;
        }
        if (typeof column.width === 'number') {
            return column.width;
        }
        if (column.width === 'fill') {
            return null;
        }
        return this._defaultColumnWidth;
    }
    getColumnFlex(column) {
        const px = this.getColumnWidth(column);
        if (px !== null) {
            return `0 0 ${px}px`;
        }
        return '1 1 0%';
    }
    setColumnWidth(column, width) {
        if (!column) {
            return;
        }
        this._columnWidths.set(column, width);
    }
    _getFrozenEndIndex() {
        for (let i = this.columns.length - 1; i >= 0; i--) {
            if (this.columns[i]?.freeze) {
                return i;
            }
        }
        return -1;
    }
    get hasFrozenColumns() {
        return this._getFrozenEndIndex() >= 0;
    }
    isColumnFrozen(column) {
        const endIndex = this._getFrozenEndIndex();
        if (endIndex < 0) {
            return false;
        }
        const idx = this.columns.indexOf(column);
        if (idx === -1) {
            return false;
        }
        return idx <= endIndex;
    }
    getColumnStickyLeft(column) {
        if (!this.isColumnFrozen(column)) {
            return null;
        }
        const endIndex = this._getFrozenEndIndex();
        if (endIndex < 0) {
            return null;
        }
        const idx = this.columns.indexOf(column);
        if (idx === -1 || idx > endIndex) {
            return null;
        }
        let left = 0;
        left += this._getSpecialColumnsLeftOffset();
        for (let i = 0; i < idx; i++) {
            const col = this.columns[i];
            if (!col || !this.isColumnFrozen(col)) {
                continue;
            }
            const w = this.getColumnWidth(col);
            if (w === null) {
                return null;
            }
            left += w;
        }
        return left;
    }
    _getSpecialColumnsLeftOffset(options) {
        const includeNumber = options?.includeNumber ?? true;
        const includeExpand = options?.includeExpand ?? true;
        const includeSelection = options?.includeSelection ?? true;
        let left = 0;
        if (!this.treeEnabled) {
            if (includeSelection && !!this.selectionMode) {
                left += this.selectionColumnWidth;
            }
            if (includeExpand && this.hasExpandableRow) {
                left += this.expandColumnWidth;
            }
        }
        if (includeNumber && this.showNumberColumnEffective) {
            const width = this.getColumnWidth(this.numberColumn);
            if (width !== null) {
                left += width;
            }
        }
        return left;
    }
    getStickyLeftForExpandColumn() {
        return this._getSpecialColumnsLeftOffset({
            includeSelection: false,
            includeExpand: false,
            includeNumber: false
        });
    }
    getStickyLeftForSelectionColumn() {
        return this._getSpecialColumnsLeftOffset({
            includeSelection: false,
            includeExpand: true,
            includeNumber: false
        });
    }
    getStickyLeftForNumberColumn() {
        return this._getSpecialColumnsLeftOffset({
            includeSelection: true,
            includeExpand: true,
            includeNumber: false
        });
    }
    get hasPagination() {
        if (this.treeEnabled) {
            return false;
        }
        return this.dataSource instanceof IGridDataSource && this.dataSource.paginatorEnabled;
    }
    get totalLength() {
        if (this.dataSource instanceof IGridDataSource) {
            return this.dataSource.length;
        }
        return this.renderedData.length;
    }
    get pageIndex() {
        if (this.dataSource instanceof IGridDataSource) {
            return this.dataSource.pageIndex;
        }
        return 0;
    }
    get pageSize() {
        if (this.dataSource instanceof IGridDataSource) {
            return this.dataSource.pageSize;
        }
        return 0;
    }
    get pageSizeOptions() {
        if (this.dataSource instanceof IGridDataSource) {
            return this.dataSource.pageSizeOptions;
        }
        return [];
    }
    onPageChange(event) {
        if (!(this.dataSource instanceof IGridDataSource)) {
            return;
        }
        this.dataSource.paginator = { pageIndex: event.pageIndex, pageSize: event.pageSize };
    }
    ngAfterContentInit() {
        this._rebuildColumnsAndHeader();
        this.columnDefs.changes.subscribe(() => this._rebuildColumnsAndHeader());
        this.customColumnDefs.changes.subscribe(() => this._rebuildColumnsAndHeader());
        this.columnGroupDefs.changes.subscribe(() => this._rebuildColumnsAndHeader());
        this._connectData();
        this._applyExistingDataSourceSort();
    }
    ngOnChanges(changes) {
        if ('dataSource' in changes && !changes['dataSource']?.firstChange) {
            this._connectData();
            this._applyExistingDataSourceSort();
        }
        if ('selectionMode' in changes &&
            changes['selectionMode']?.previousValue !== changes['selectionMode']?.currentValue) {
            this.clearSelection();
        }
        if ('tree' in changes && !changes['tree']?.firstChange) {
            this._connectData();
        }
        if ('treeInitialExpandLevel' in changes && !changes['treeInitialExpandLevel']?.firstChange && this.treeEnabled) {
            this._connectData();
        }
    }
    ngOnDestroy() {
        this._dataSub?.unsubscribe();
        if (this.dataSource instanceof IGridDataSource) {
            this.dataSource.disconnect();
        }
    }
    _applyExistingDataSourceSort() {
        if (!(this.dataSource instanceof IGridDataSource)) {
            this.sortStates = [];
            return;
        }
        const sort = this.dataSource.sort;
        if (!sort || sort.length === 0) {
            this.sortStates = [];
            return;
        }
        this.sortStates = sort.map((s) => ({ active: s.active, direction: s.direction }));
    }
    _rebuildColumnsAndHeader(fromDataChange = false) {
        const directCols = this.columnDefs?.toArray?.() ?? [];
        const directCustom = this.customColumnDefs?.toArray?.() ?? [];
        const groups = this.columnGroupDefs?.toArray?.() ?? [];
        const hasAnyGrouping = groups.length > 0;
        const groupedColsSet = new Set();
        const groupedCustomSet = new Set();
        for (const g of groups) {
            (g.columns?.toArray?.() ?? []).forEach((c) => groupedColsSet.add(c));
            (g.customColumns?.toArray?.() ?? []).forEach((c) => groupedCustomSet.add(c));
        }
        const topLevelCols = directCols.filter((c) => !groupedColsSet.has(c));
        const topLevelCustom = directCustom.filter((c) => !groupedCustomSet.has(c));
        const hasExplicit = hasAnyGrouping || topLevelCols.length > 0 || topLevelCustom.length > 0 || directCols.length > 0;
        if (hasExplicit) {
            const headerItems = [];
            for (const c of topLevelCols) {
                headerItems.push({ kind: 'col', col: c });
            }
            for (const g of groups) {
                const gCols = [...(g.columns?.toArray?.() ?? []), ...(g.customColumns?.toArray?.() ?? [])];
                headerItems.push({
                    kind: 'group',
                    title: g.title || '',
                    columns: gCols
                });
            }
            for (const c of topLevelCustom) {
                headerItems.push({ kind: 'col', col: c });
            }
            const flat = [];
            for (const item of headerItems) {
                if (item.kind === 'col') {
                    flat.push(item.col);
                }
                else {
                    flat.push(...item.columns);
                }
            }
            this.headerItems = headerItems;
            this.columns = flat;
            this._seedColumnWidths();
            return;
        }
        if (fromDataChange || !this.columns.length) {
            const autoCols = this._buildAutoColumnsFromData();
            this.columns = autoCols;
            this.headerItems = autoCols.map((c) => ({ kind: 'col', col: c }));
            this._seedColumnWidths();
            return;
        }
        this.headerItems = this.columns.map((c) => ({ kind: 'col', col: c }));
        this._seedColumnWidths();
    }
    _seedColumnWidths() {
        this.columns.forEach((col) => {
            if (!this._columnWidths.has(col)) {
                const px = this.getColumnWidth(col);
                if (px !== null) {
                    this._columnWidths.set(col, px);
                }
            }
        });
        if (this.showNumberColumnEffective) {
            const numCol = this.numberColumn;
            if (!this._columnWidths.has(numCol)) {
                const px = this.getColumnWidth(numCol);
                if (px !== null) {
                    this._columnWidths.set(numCol, px);
                }
            }
        }
    }
    _buildAutoColumnsFromData() {
        const rows = this._getAllDataRows();
        if (!rows.length) {
            return [];
        }
        const first = rows[0];
        if (first === null || typeof first !== 'object') {
            return [];
        }
        const keys = Object.keys(first);
        return keys.map((key) => ({
            fieldName: key,
            title: key,
            sortable: true,
            resizable: true,
            width: 'fill',
            freeze: false,
            isAuto: true
        }));
    }
    _updateCurrentFilterText() {
        this.currentFilterText = this.dataSource instanceof IGridDataSource ? this.dataSource.filter : '';
    }
    _connectData() {
        this._dataSub?.unsubscribe();
        if (this.treeEnabled) {
            if (this.dataSource instanceof IGridDataSource) {
                this._dataSub = this.dataSource.connect().subscribe((data) => {
                    const roots = data || [];
                    this._buildTreeMeta(roots);
                    this._rebuildTreeRendered();
                    this._rebuildColumnsAndHeader(true);
                });
                return;
            }
            if (Array.isArray(this.dataSource)) {
                const roots = this.dataSource;
                this._buildTreeMeta(roots);
                this._rebuildTreeRendered();
                this._rebuildColumnsAndHeader(true);
                return;
            }
            this.renderedData = [];
            this._reconcileSelectionWithData();
            this._reconcileExpandedWithData();
            this._rebuildColumnsAndHeader(true);
            this._updateCurrentFilterText();
            return;
        }
        if (this.dataSource instanceof IGridDataSource) {
            this._dataSub = this.dataSource.connect().subscribe((data) => {
                this.renderedData = data || [];
                this._reconcileSelectionWithData();
                this._reconcileExpandedWithData();
                if (!this._hasExplicitColumns()) {
                    this._rebuildColumnsAndHeader(true);
                }
                this._updateCurrentFilterText();
            });
            return;
        }
        if (Array.isArray(this.dataSource)) {
            this.renderedData = this.dataSource;
            this._reconcileSelectionWithData();
            this._reconcileExpandedWithData();
            this._rebuildColumnsAndHeader(true);
            this._updateCurrentFilterText();
            return;
        }
        this.renderedData = [];
        this._reconcileSelectionWithData();
        this._reconcileExpandedWithData();
        this._rebuildColumnsAndHeader(true);
        this._updateCurrentFilterText();
    }
    onRowClicked(row) {
        this.onRowClick.emit(row);
    }
    get singleSelectionName() {
        return `i-grid-radio-${this._id}`;
    }
    getRowNumber(visibleRowIndex) {
        if (this.dataSource instanceof IGridDataSource && this.hasPagination) {
            return this.pageIndex * this.pageSize + visibleRowIndex + 1;
        }
        return visibleRowIndex + 1;
    }
    getFrozenColumnZ(column) {
        const endIndex = this._getFrozenEndIndex();
        if (endIndex < 0) {
            return 2;
        }
        const idx = this.columns.indexOf(column);
        if (idx === -1) {
            return 2;
        }
        const base = 20;
        return base + (endIndex - idx);
    }
    getColumnTrack(col, index) {
        if (col.fieldName) {
            return `field:${col.fieldName}`;
        }
        return `custom:${col.title || 'col'}:${index}`;
    }
    getHeaderItemTrack(item, index) {
        if (item.kind === 'col') {
            return `col:${this.getColumnTrack(item.col, index)}`;
        }
        const childKeys = item.columns.map((col, i) => this.getColumnTrack(col, i)).join('|');
        return `group:${item.title}:${childKeys}`;
    }
    getRowTrack(row, index) {
        if (this.trackBy) {
            return this.trackBy(row);
        }
        const anyRow = row;
        return anyRow?.id ?? anyRow?.uid ?? anyRow?.uuid ?? anyRow?.key ?? anyRow?.code ?? index;
    }
    _hasExplicitColumns() {
        const directCols = this.columnDefs?.toArray?.() ?? [];
        const directCustom = this.customColumnDefs?.toArray?.() ?? [];
        const groups = this.columnGroupDefs?.toArray?.() ?? [];
        return groups.length > 0 || directCols.length > 0 || directCustom.length > 0;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGrid, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IGrid, isStandalone: true, selector: "i-grid", inputs: { dataSource: "dataSource", selectionMode: "selectionMode", tree: "tree", treeIndent: "treeIndent", trackBy: "trackBy", treeColumn: "treeColumn", treeInitialExpandLevel: "treeInitialExpandLevel", showNumberColumn: ["showNumberColumn", "showNumberColumn", booleanAttribute], sortMode: "sortMode" }, outputs: { onSelectionChange: "onSelectionChange", onRowClick: "onRowClick", onRowExpandChange: "onRowExpandChange", onExpandedRowsChange: "onExpandedRowsChange", onServerSortChange: "onServerSortChange", onServerPageChange: "onServerPageChange", onServerFilterChange: "onServerFilterChange" }, host: { attributes: { "role": "table" }, classAttribute: "i-grid" }, queries: [{ propertyName: "expandableRowDef", first: true, predicate: IGridRowDefDirective, descendants: true }, { propertyName: "columnDefs", predicate: IGridColumn }, { propertyName: "customColumnDefs", predicate: IGridCustomColumn }, { propertyName: "columnGroupDefs", predicate: IGridColumnGroup }], exportAs: ["iGrid"], usesOnChanges: true, ngImport: i0, template: `<i-grid-viewport>
      @if (headerItems.length) {
        <i-grid-header-row>
          @if (!treeEnabled && hasExpandableRow && !expandableRowDef?.iRowDefExpandSingle) {
            <i-grid-header-cell
              class="i-grid-expand-cell i-grid-expand-cell--header i-grid-header-cell--frozen"
              [fixedWidth]="expandColumnWidth"
              [style.left.px]="getStickyLeftForExpandColumn()"
              [style.position]="'sticky'">
              <span class="i-grid-header-cell__content">
                <i-button
                  class="i-grid-expand-toggle"
                  size="2xs"
                  variant="outline"
                  [icon]="allVisibleExpanded ? 'down' : 'next'"
                  (onClick)="onToggleAllExpanded()" />
              </span>
            </i-grid-header-cell>
          }

          @if (!treeEnabled && selectionMode) {
            <i-grid-header-cell
              class="i-grid-selection-cell i-grid-selection-cell--header i-grid-header-cell--frozen"
              [fixedWidth]="selectionColumnWidth"
              [style.left.px]="getStickyLeftForSelectionColumn()"
              [style.position]="'sticky'">
              <span class="i-grid-header-cell__content">
                @if (selectionMode === 'multiple') {
                  <input
                    type="checkbox"
                    [checked]="allVisibleSelected"
                    [indeterminate]="someVisibleSelected"
                    (change)="onToggleAllVisible()"
                    (click)="$event.stopPropagation()" />
                }
              </span>
            </i-grid-header-cell>
          }

          @if (showNumberColumnEffective) {
            <i-grid-header-cell
              class="i-grid-number-cell i-grid-number-cell--header"
              [class.i-grid-header-cell--frozen]="hasFrozenColumns"
              [column]="numberColumn"
              [style.left.px]="hasFrozenColumns ? getStickyLeftForNumberColumn() : null"
              [style.position]="hasFrozenColumns ? 'sticky' : null"
              [style.zIndex]="hasFrozenColumns ? 3 : null">
              {{ numberColumn.title }}
            </i-grid-header-cell>
          }

          @for (item of headerItems; track getHeaderItemTrack(item, i); let i = $index) {
            @if (item.kind === 'col') {
              @let col = item.col;

              @if (treeEnabled && isTreeHostColumn(col)) {
                <i-grid-header-cell [class.i-grid-header-cell--auto]="col.isAuto" [column]="col">
                  <span class="i-grid-tree-head">
                    <i-button
                      class="i-grid-tree-expand-all"
                      size="2xs"
                      variant="outline"
                      [icon]="anyTreeExpanded ? 'down' : 'next'"
                      (onClick)="onToggleAllTree(); $event.stopPropagation()" />

                    @if (selectionMode === 'multiple') {
                      <input
                        class="i-grid-tree-header-checkbox"
                        type="checkbox"
                        [checked]="allVisibleSelected"
                        [indeterminate]="someVisibleSelected"
                        (change)="onToggleAllVisible()"
                        (click)="$event.stopPropagation()" />
                    }

                    <span class="i-grid-tree-head__title">{{ col.title || col.fieldName }}</span>
                  </span>
                </i-grid-header-cell>
              } @else {
                @if (col.headerDef; as tmpl) {
                  <ng-container [ngTemplateOutlet]="tmpl" />
                } @else {
                  <i-grid-header-cell [class.i-grid-header-cell--auto]="col.isAuto" [column]="col">
                    {{ col.title || col.fieldName }}
                  </i-grid-header-cell>
                }
              }
            } @else {
              @let g = item;

              <i-grid-header-cell-group>
                <i-grid-header-cell>
                  {{ g.title }}
                </i-grid-header-cell>

                <i-grid-header-cell-group-columns>
                  @for (col of g.columns; track getColumnTrack(col, $index)) {
                    @if (col.headerDef; as tmpl) {
                      <ng-container [ngTemplateOutlet]="tmpl" />
                    } @else {
                      <i-grid-header-cell [class.i-grid-header-cell--auto]="col.isAuto" [column]="col">
                        {{ col.title || col.fieldName }}
                      </i-grid-header-cell>
                    }
                  }
                </i-grid-header-cell-group-columns>
              </i-grid-header-cell-group>
            }
          }
        </i-grid-header-row>
      }

      @for (row of renderedData; track getRowTrack(row, rowIndex); let rowIndex = $index) {
        <i-grid-row [class.i-grid-selection-row]="!!selectionMode" (click)="onRowClicked(row)">
          @if (!treeEnabled && hasExpandableRow) {
            <i-grid-cell
              class="i-grid-expand-cell i-grid-expand-cell--body"
              [fixedWidth]="expandColumnWidth"
              [style.left.px]="getStickyLeftForExpandColumn()"
              [style.position]="'sticky'"
              (click)="$event.stopPropagation()">
              <span class="i-grid-expand-cell__content">
                <i-button
                  class="i-grid-expand-toggle"
                  size="2xs"
                  variant="outline"
                  [icon]="isRowExpanded(row) ? 'down' : 'next'"
                  (onClick)="onExpandToggle(row, $event)" />
              </span>
            </i-grid-cell>
          }

          @if (!treeEnabled && selectionMode) {
            <i-grid-cell
              class="i-grid-selection-cell i-grid-selection-cell--body"
              [fixedWidth]="selectionColumnWidth"
              [style.left.px]="getStickyLeftForSelectionColumn()"
              [style.position]="'sticky'"
              (click)="$event.stopPropagation()">
              @if (selectionMode === 'multiple') {
                <input
                  type="checkbox"
                  [checked]="getRowChecked(row)"
                  [indeterminate]="getRowIndeterminate(row)"
                  (change)="onRowSelectionToggle(row)" />
              } @else if (selectionMode === 'single') {
                <input
                  type="radio"
                  [checked]="isRowSelected(row)"
                  [name]="singleSelectionName"
                  (change)="onRowSelectionToggle(row)" />
              }
            </i-grid-cell>
          }

          @if (showNumberColumnEffective) {
            <i-grid-cell
              class="i-grid-number-cell i-grid-number-cell--body"
              [class.i-grid-cell--frozen]="hasFrozenColumns"
              [column]="numberColumn"
              [style.left.px]="hasFrozenColumns ? getStickyLeftForNumberColumn() : null"
              [style.position]="hasFrozenColumns ? 'sticky' : null"
              [style.zIndex]="hasFrozenColumns ? 2 : null"
              (click)="$event.stopPropagation()">
              <span class="i-grid-cell__content">
                {{ getRowNumber(rowIndex) }}
              </span>
            </i-grid-cell>
          }

          @for (col of columns; track getColumnTrack(col, colIndex); let colIndex = $index) {
            @if (treeEnabled && isTreeHostColumn(col)) {
              <i-grid-cell [class.i-grid-cell--auto]="col.isAuto" [column]="col" (click)="$event.stopPropagation()">
                <span class="i-grid-tree-inline">
                  <span class="i-grid-tree-indent" [style.width.px]="getTreeIndentPx(row)"></span>

                  @if (hasChildren(row)) {
                    <i-button
                      class="i-grid-tree-toggle"
                      size="2xs"
                      variant="outline"
                      [icon]="isExpanded(row) ? 'down' : 'next'"
                      (onClick)="onTreeToggle(row, $event)" />
                  } @else {
                    <span class="i-grid-tree-spacer"></span>
                  }

                  @if (selectionMode === 'multiple') {
                    <input
                      class="i-grid-tree-checkbox"
                      type="checkbox"
                      [checked]="getRowChecked(row)"
                      [indeterminate]="getRowIndeterminate(row)"
                      (change)="onRowSelectionToggle(row)"
                      (click)="$event.stopPropagation()" />
                  } @else if (selectionMode === 'single') {
                    <input
                      class="i-grid-tree-radio"
                      type="radio"
                      [checked]="isRowSelected(row)"
                      [name]="singleSelectionName"
                      (change)="onRowSelectionToggle(row)"
                      (click)="$event.stopPropagation()" />
                  }

                  @if (col.cellDef; as tmpl) {
                    <ng-container
                      [ngTemplateOutlet]="tmpl"
                      [ngTemplateOutletContext]="{
                        $implicit: row,
                        row: row,
                        index: rowIndex,
                        column: col
                      }" />
                  } @else {
                    <span
                      class="i-grid-tree-text"
                      truncatedTooltip
                      [innerHTML]="
                        col.fieldName ? ($any(row)[col.fieldName] | highlight: currentFilterText) : ''
                      "></span>
                  }
                </span>
              </i-grid-cell>
            } @else {
              @if (col.cellDef; as tmpl) {
                <ng-container
                  [ngTemplateOutlet]="tmpl"
                  [ngTemplateOutletContext]="{
                    $implicit: row,
                    row: row,
                    index: rowIndex,
                    column: col
                  }" />
              } @else {
                <i-grid-cell [class.i-grid-cell--auto]="col.isAuto" [column]="col">
                  <span
                    class="i-grid-cell__content"
                    truncatedTooltip
                    [innerHTML]="col.fieldName ? ($any(row)[col.fieldName] | highlight: currentFilterText) : ''">
                  </span>
                </i-grid-cell>
              }
            }
          }
        </i-grid-row>

        @if (hasExpandableRow && isRowExpanded(row)) {
          <ng-container
            [ngTemplateOutlet]="expandableRowDef!.template"
            [ngTemplateOutletContext]="{ $implicit: row, row: row, index: rowIndex }" />
        }
      }
    </i-grid-viewport>

    @if (hasPagination) {
      <div class="i-grid-footer">
        <i-paginator
          [length]="totalLength"
          [pageIndex]="pageIndex"
          [pageSize]="pageSize"
          [pageSizeOptions]="pageSizeOptions"
          (onPageChange)="onPageChange($event)" />
      </div>
    }`, isInline: true, dependencies: [{ kind: "directive", type: NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }, { kind: "directive", type: IGridHeaderRowDirective, selector: "i-grid-header-row" }, { kind: "directive", type: IGridRowDirective, selector: "i-grid-row" }, { kind: "component", type: IGridHeaderCell, selector: "i-grid-header-cell", inputs: ["column", "fixedWidth"] }, { kind: "component", type: IGridCell, selector: "i-grid-cell", inputs: ["column", "fixedWidth"] }, { kind: "component", type: IPaginator, selector: "i-paginator", inputs: ["length", "pageIndex", "pageSize", "pageSizeOptions"], outputs: ["onPageChange"] }, { kind: "component", type: IButton, selector: "i-button", inputs: ["disabled", "loading", "type", "loadingText", "variant", "size", "icon", "routerLink", "queryParams", "fragment", "state", "href", "target", "rel"], outputs: ["onClick"] }, { kind: "directive", type: ITruncatedTooltipDirective, selector: "[truncatedTooltip]", inputs: ["truncatedTooltip"] }, { kind: "component", type: IGridHeaderCellGroup, selector: "i-grid-header-cell-group" }, { kind: "component", type: IGridHeaderCellGroupColumns, selector: "i-grid-header-cell-group-columns" }, { kind: "component", type: IGridViewport, selector: "i-grid-viewport" }, { kind: "pipe", type: IHighlightPipe, name: "highlight" }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGrid, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-grid',
                    imports: [
                        NgTemplateOutlet,
                        IGridHeaderRowDirective,
                        IGridRowDirective,
                        IGridHeaderCell,
                        IGridCell,
                        IPaginator,
                        IButton,
                        IHighlightPipe,
                        ITruncatedTooltipDirective,
                        IGridHeaderCellGroup,
                        IGridHeaderCellGroupColumns,
                        IGridViewport
                    ],
                    template: `<i-grid-viewport>
      @if (headerItems.length) {
        <i-grid-header-row>
          @if (!treeEnabled && hasExpandableRow && !expandableRowDef?.iRowDefExpandSingle) {
            <i-grid-header-cell
              class="i-grid-expand-cell i-grid-expand-cell--header i-grid-header-cell--frozen"
              [fixedWidth]="expandColumnWidth"
              [style.left.px]="getStickyLeftForExpandColumn()"
              [style.position]="'sticky'">
              <span class="i-grid-header-cell__content">
                <i-button
                  class="i-grid-expand-toggle"
                  size="2xs"
                  variant="outline"
                  [icon]="allVisibleExpanded ? 'down' : 'next'"
                  (onClick)="onToggleAllExpanded()" />
              </span>
            </i-grid-header-cell>
          }

          @if (!treeEnabled && selectionMode) {
            <i-grid-header-cell
              class="i-grid-selection-cell i-grid-selection-cell--header i-grid-header-cell--frozen"
              [fixedWidth]="selectionColumnWidth"
              [style.left.px]="getStickyLeftForSelectionColumn()"
              [style.position]="'sticky'">
              <span class="i-grid-header-cell__content">
                @if (selectionMode === 'multiple') {
                  <input
                    type="checkbox"
                    [checked]="allVisibleSelected"
                    [indeterminate]="someVisibleSelected"
                    (change)="onToggleAllVisible()"
                    (click)="$event.stopPropagation()" />
                }
              </span>
            </i-grid-header-cell>
          }

          @if (showNumberColumnEffective) {
            <i-grid-header-cell
              class="i-grid-number-cell i-grid-number-cell--header"
              [class.i-grid-header-cell--frozen]="hasFrozenColumns"
              [column]="numberColumn"
              [style.left.px]="hasFrozenColumns ? getStickyLeftForNumberColumn() : null"
              [style.position]="hasFrozenColumns ? 'sticky' : null"
              [style.zIndex]="hasFrozenColumns ? 3 : null">
              {{ numberColumn.title }}
            </i-grid-header-cell>
          }

          @for (item of headerItems; track getHeaderItemTrack(item, i); let i = $index) {
            @if (item.kind === 'col') {
              @let col = item.col;

              @if (treeEnabled && isTreeHostColumn(col)) {
                <i-grid-header-cell [class.i-grid-header-cell--auto]="col.isAuto" [column]="col">
                  <span class="i-grid-tree-head">
                    <i-button
                      class="i-grid-tree-expand-all"
                      size="2xs"
                      variant="outline"
                      [icon]="anyTreeExpanded ? 'down' : 'next'"
                      (onClick)="onToggleAllTree(); $event.stopPropagation()" />

                    @if (selectionMode === 'multiple') {
                      <input
                        class="i-grid-tree-header-checkbox"
                        type="checkbox"
                        [checked]="allVisibleSelected"
                        [indeterminate]="someVisibleSelected"
                        (change)="onToggleAllVisible()"
                        (click)="$event.stopPropagation()" />
                    }

                    <span class="i-grid-tree-head__title">{{ col.title || col.fieldName }}</span>
                  </span>
                </i-grid-header-cell>
              } @else {
                @if (col.headerDef; as tmpl) {
                  <ng-container [ngTemplateOutlet]="tmpl" />
                } @else {
                  <i-grid-header-cell [class.i-grid-header-cell--auto]="col.isAuto" [column]="col">
                    {{ col.title || col.fieldName }}
                  </i-grid-header-cell>
                }
              }
            } @else {
              @let g = item;

              <i-grid-header-cell-group>
                <i-grid-header-cell>
                  {{ g.title }}
                </i-grid-header-cell>

                <i-grid-header-cell-group-columns>
                  @for (col of g.columns; track getColumnTrack(col, $index)) {
                    @if (col.headerDef; as tmpl) {
                      <ng-container [ngTemplateOutlet]="tmpl" />
                    } @else {
                      <i-grid-header-cell [class.i-grid-header-cell--auto]="col.isAuto" [column]="col">
                        {{ col.title || col.fieldName }}
                      </i-grid-header-cell>
                    }
                  }
                </i-grid-header-cell-group-columns>
              </i-grid-header-cell-group>
            }
          }
        </i-grid-header-row>
      }

      @for (row of renderedData; track getRowTrack(row, rowIndex); let rowIndex = $index) {
        <i-grid-row [class.i-grid-selection-row]="!!selectionMode" (click)="onRowClicked(row)">
          @if (!treeEnabled && hasExpandableRow) {
            <i-grid-cell
              class="i-grid-expand-cell i-grid-expand-cell--body"
              [fixedWidth]="expandColumnWidth"
              [style.left.px]="getStickyLeftForExpandColumn()"
              [style.position]="'sticky'"
              (click)="$event.stopPropagation()">
              <span class="i-grid-expand-cell__content">
                <i-button
                  class="i-grid-expand-toggle"
                  size="2xs"
                  variant="outline"
                  [icon]="isRowExpanded(row) ? 'down' : 'next'"
                  (onClick)="onExpandToggle(row, $event)" />
              </span>
            </i-grid-cell>
          }

          @if (!treeEnabled && selectionMode) {
            <i-grid-cell
              class="i-grid-selection-cell i-grid-selection-cell--body"
              [fixedWidth]="selectionColumnWidth"
              [style.left.px]="getStickyLeftForSelectionColumn()"
              [style.position]="'sticky'"
              (click)="$event.stopPropagation()">
              @if (selectionMode === 'multiple') {
                <input
                  type="checkbox"
                  [checked]="getRowChecked(row)"
                  [indeterminate]="getRowIndeterminate(row)"
                  (change)="onRowSelectionToggle(row)" />
              } @else if (selectionMode === 'single') {
                <input
                  type="radio"
                  [checked]="isRowSelected(row)"
                  [name]="singleSelectionName"
                  (change)="onRowSelectionToggle(row)" />
              }
            </i-grid-cell>
          }

          @if (showNumberColumnEffective) {
            <i-grid-cell
              class="i-grid-number-cell i-grid-number-cell--body"
              [class.i-grid-cell--frozen]="hasFrozenColumns"
              [column]="numberColumn"
              [style.left.px]="hasFrozenColumns ? getStickyLeftForNumberColumn() : null"
              [style.position]="hasFrozenColumns ? 'sticky' : null"
              [style.zIndex]="hasFrozenColumns ? 2 : null"
              (click)="$event.stopPropagation()">
              <span class="i-grid-cell__content">
                {{ getRowNumber(rowIndex) }}
              </span>
            </i-grid-cell>
          }

          @for (col of columns; track getColumnTrack(col, colIndex); let colIndex = $index) {
            @if (treeEnabled && isTreeHostColumn(col)) {
              <i-grid-cell [class.i-grid-cell--auto]="col.isAuto" [column]="col" (click)="$event.stopPropagation()">
                <span class="i-grid-tree-inline">
                  <span class="i-grid-tree-indent" [style.width.px]="getTreeIndentPx(row)"></span>

                  @if (hasChildren(row)) {
                    <i-button
                      class="i-grid-tree-toggle"
                      size="2xs"
                      variant="outline"
                      [icon]="isExpanded(row) ? 'down' : 'next'"
                      (onClick)="onTreeToggle(row, $event)" />
                  } @else {
                    <span class="i-grid-tree-spacer"></span>
                  }

                  @if (selectionMode === 'multiple') {
                    <input
                      class="i-grid-tree-checkbox"
                      type="checkbox"
                      [checked]="getRowChecked(row)"
                      [indeterminate]="getRowIndeterminate(row)"
                      (change)="onRowSelectionToggle(row)"
                      (click)="$event.stopPropagation()" />
                  } @else if (selectionMode === 'single') {
                    <input
                      class="i-grid-tree-radio"
                      type="radio"
                      [checked]="isRowSelected(row)"
                      [name]="singleSelectionName"
                      (change)="onRowSelectionToggle(row)"
                      (click)="$event.stopPropagation()" />
                  }

                  @if (col.cellDef; as tmpl) {
                    <ng-container
                      [ngTemplateOutlet]="tmpl"
                      [ngTemplateOutletContext]="{
                        $implicit: row,
                        row: row,
                        index: rowIndex,
                        column: col
                      }" />
                  } @else {
                    <span
                      class="i-grid-tree-text"
                      truncatedTooltip
                      [innerHTML]="
                        col.fieldName ? ($any(row)[col.fieldName] | highlight: currentFilterText) : ''
                      "></span>
                  }
                </span>
              </i-grid-cell>
            } @else {
              @if (col.cellDef; as tmpl) {
                <ng-container
                  [ngTemplateOutlet]="tmpl"
                  [ngTemplateOutletContext]="{
                    $implicit: row,
                    row: row,
                    index: rowIndex,
                    column: col
                  }" />
              } @else {
                <i-grid-cell [class.i-grid-cell--auto]="col.isAuto" [column]="col">
                  <span
                    class="i-grid-cell__content"
                    truncatedTooltip
                    [innerHTML]="col.fieldName ? ($any(row)[col.fieldName] | highlight: currentFilterText) : ''">
                  </span>
                </i-grid-cell>
              }
            }
          }
        </i-grid-row>

        @if (hasExpandableRow && isRowExpanded(row)) {
          <ng-container
            [ngTemplateOutlet]="expandableRowDef!.template"
            [ngTemplateOutletContext]="{ $implicit: row, row: row, index: rowIndex }" />
        }
      }
    </i-grid-viewport>

    @if (hasPagination) {
      <div class="i-grid-footer">
        <i-paginator
          [length]="totalLength"
          [pageIndex]="pageIndex"
          [pageSize]="pageSize"
          [pageSizeOptions]="pageSizeOptions"
          (onPageChange)="onPageChange($event)" />
      </div>
    }`,
                    exportAs: 'iGrid',
                    host: {
                        class: 'i-grid',
                        role: 'table'
                    }
                }]
        }], propDecorators: { dataSource: [{
                type: Input
            }], selectionMode: [{
                type: Input
            }], tree: [{
                type: Input
            }], treeIndent: [{
                type: Input
            }], trackBy: [{
                type: Input
            }], treeColumn: [{
                type: Input
            }], treeInitialExpandLevel: [{
                type: Input
            }], showNumberColumn: [{
                type: Input,
                args: [{ transform: booleanAttribute }]
            }], sortMode: [{
                type: Input
            }], onSelectionChange: [{
                type: Output
            }], onRowClick: [{
                type: Output
            }], onRowExpandChange: [{
                type: Output
            }], onExpandedRowsChange: [{
                type: Output
            }], onServerSortChange: [{
                type: Output
            }], onServerPageChange: [{
                type: Output
            }], onServerFilterChange: [{
                type: Output
            }], columnDefs: [{
                type: ContentChildren,
                args: [IGridColumn]
            }], customColumnDefs: [{
                type: ContentChildren,
                args: [IGridCustomColumn]
            }], columnGroupDefs: [{
                type: ContentChildren,
                args: [IGridColumnGroup]
            }], expandableRowDef: [{
                type: ContentChild,
                args: [IGridRowDefDirective]
            }] } });
const I_GRID_DECLARATIONS = [
    IGrid,
    IGridViewport,
    IGridColumn,
    IGridCustomColumn,
    IGridColumnGroup,
    IGridHeaderCellDefDirective,
    IGridCellDefDirective,
    IGridRowDefDirective,
    IGridExpandableRow,
    IGridHeaderCell,
    IGridCell,
    IGridHeaderRowDirective,
    IGridRowDirective,
    IGridHeaderCellGroup,
    IGridHeaderCellGroupColumns
];
class IGridModule {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "21.2.18", ngImport: i0, type: IGridModule, imports: [IGrid, IGridViewport, IGridColumn, IGridCustomColumn, IGridColumnGroup, IGridHeaderCellDefDirective, IGridCellDefDirective, IGridRowDefDirective, IGridExpandableRow, IGridHeaderCell, IGridCell, IGridHeaderRowDirective, IGridRowDirective, IGridHeaderCellGroup, IGridHeaderCellGroupColumns, IPaginator], exports: [IGrid, IGridViewport, IGridColumn, IGridCustomColumn, IGridColumnGroup, IGridHeaderCellDefDirective, IGridCellDefDirective, IGridRowDefDirective, IGridExpandableRow, IGridHeaderCell, IGridCell, IGridHeaderRowDirective, IGridRowDirective, IGridHeaderCellGroup, IGridHeaderCellGroupColumns, IPaginator] }); }
    static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridModule }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IGridModule, decorators: [{
            type: NgModule,
            args: [{
                    imports: [...I_GRID_DECLARATIONS, IPaginator],
                    exports: [...I_GRID_DECLARATIONS, IPaginator]
                }]
        }] });

class IHTitleBreadcrumbService {
    constructor() {
        this.titleOverride = signal(null, ...(ngDevMode ? [{ debugName: "titleOverride" }] : /* istanbul ignore next */ []));
        this.breadcrumbsOverride = signal(null, ...(ngDevMode ? [{ debugName: "breadcrumbsOverride" }] : /* istanbul ignore next */ []));
    }
    setTitle(title) {
        this.titleOverride.set(title ?? null);
    }
    setBreadcrumbs(items) {
        this.breadcrumbsOverride.set(items ?? null);
    }
    clear() {
        this.titleOverride.set(null);
        this.breadcrumbsOverride.set(null);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHTitleBreadcrumbService, deps: [], target: i0.ɵɵFactoryTarget.Injectable }); }
    static { this.ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHTitleBreadcrumbService, providedIn: 'root' }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHTitleBreadcrumbService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });
class IHContent {
    constructor() {
        this.router = inject(Router);
        this.activatedRoute = inject(ActivatedRoute);
        this.baseHref = inject(APP_BASE_HREF);
        this.shell = inject(IHTitleBreadcrumbService);
        this.sidebarVisibility = true;
        this.onSidebarToggled = output();
        this.breadcrumb$ = this.router.events.pipe(filter((e) => e instanceof NavigationEnd), startWith(null), // emit once on init
        map(() => this.buildBreadcrumb(this.activatedRoute.root)), shareReplay(1));
        this.pageTitle$ = this.breadcrumb$.pipe(map((breadcrumbs) => {
            const lastBreadcrumb = breadcrumbs[breadcrumbs.length - 1];
            return lastBreadcrumb ? lastBreadcrumb.label : null;
        }), shareReplay(1));
    }
    buildBreadcrumb(route, url = '', breadcrumbs = []) {
        const routeConfig = route.routeConfig;
        if (routeConfig) {
            const path = routeConfig.path ?? '';
            // Resolve path segments, including route params
            const segments = path
                .split('/')
                .filter(Boolean)
                .map((segment) => {
                if (segment.startsWith(':')) {
                    const paramName = segment.substring(1);
                    return route.snapshot.params[paramName] ?? segment;
                }
                return segment;
            });
            const nextUrlPart = segments.join('/');
            const nextUrl = nextUrlPart.length > 0 ? `${url}/${nextUrlPart}` : url || '/';
            const data = routeConfig.data;
            const label = data?.title;
            if (label) {
                breadcrumbs.push({
                    label,
                    url: nextUrl
                });
            }
            url = nextUrl;
        }
        if (route.firstChild) {
            return this.buildBreadcrumb(route.firstChild, url, breadcrumbs);
        }
        return breadcrumbs;
    }
    toggleSidebar() {
        this.sidebarVisibility = !this.sidebarVisibility;
        this.onSidebarToggled.emit(this.sidebarVisibility);
    }
    /* =========================================================
     * IMPORTANT: React Router sync when Angular changes URL
     * ========================================================= */
    onOverrideBreadcrumbClick(e) {
        // Only for normal left-click navigation.
        // Let browser handle right-click, ctrl/cmd-click, middle click, etc.
        if (e.button !== 0)
            return;
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)
            return;
        // Angular routerLink will update the URL via pushState.
        // React Router (BrowserRouter) won't notice unless popstate is fired.
        queueMicrotask(() => {
            window.dispatchEvent(new PopStateEvent('popstate'));
        });
    }
    /* =========================================================
     * Override breadcrumb link helpers (baseHref aware)
     * ========================================================= */
    normalizeBaseHref() {
        let b = (this.baseHref ?? '/').trim();
        // ensure leading slash
        if (!b.startsWith('/'))
            b = `/${b}`;
        // ensure trailing slash
        if (!b.endsWith('/'))
            b = `${b}/`;
        // collapse repeated slashes
        b = b.replace(/\/{2,}/g, '/');
        return b;
    }
    normalizePath(url) {
        let u = (url ?? '').trim();
        if (!u)
            return '/';
        // support only path-like urls here; if ever full origin is passed, keep it
        if (/^https?:\/\//i.test(u))
            return u;
        if (!u.startsWith('/'))
            u = `/${u}`;
        u = u.replace(/\/{2,}/g, '/');
        // fix common mistake: "/-/-/dashboard" -> "/-/dashboard"
        u = u.replace(/^\/-\/-\/+/, '/-/');
        return u;
    }
    /**
     * RouterLink will prefix baseHref automatically.
     * So we must NOT include baseHref in the value passed to [routerLink].
     *
     * baseHref "/-/" examples:
     * - "/-/dashboard" -> "/dashboard"
     * - "/dashboard"   -> "/dashboard"
     * - "/"            -> "/"
     */
    overrideRouterLink(url) {
        const base = this.normalizeBaseHref(); // "/-/"
        const abs = this.normalizePath(url); // "/-/dashboard" or "/dashboard"
        // if already includes baseHref, strip it
        if (abs.startsWith(base)) {
            // base ends with "/" so slice base.length - 1 keeps leading "/"
            const stripped = abs.slice(base.length - 1);
            return stripped.length ? stripped : '/';
        }
        return abs;
    }
    /**
     * Browser href must include baseHref so "open in new tab" goes to the correct URL.
     *
     * baseHref "/-/" examples:
     * - "/dashboard"   -> "/-/dashboard"
     * - "/-/dashboard" -> "/-/dashboard"
     * - "/"            -> "/-/"
     */
    overrideHref(url) {
        const base = this.normalizeBaseHref(); // "/-/"
        const abs = this.normalizePath(url);
        // already includes baseHref
        if (abs.startsWith(base))
            return abs;
        // home
        if (abs === '/')
            return base;
        // join
        return `${base}${abs.slice(1)}`.replace(/\/{2,}/g, '/');
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHContent, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IHContent, isStandalone: true, selector: "ih-content", outputs: { onSidebarToggled: "onSidebarToggled" }, ngImport: i0, template: `
    <div class="ih-content-header">
      <a class="i-clickable" (click)="toggleSidebar()">
        @if (sidebarVisibility) {
          <img alt="sidebar-left" src="svgs/sidebar-left.svg" />
        } @else {
          <img alt="sidebar-right" src="svgs/sidebar-right.svg" />
        }
      </a>

      <!-- ✅ title override reacts immediately -->
      <h1>{{ shell.titleOverride() || (pageTitle$ | async) || 'Insight' }}</h1>
    </div>

    <div class="ih-content-breadcrumbs">
      @let override = shell.breadcrumbsOverride();

      @if (override && override.length > 0) {
        @for (b of override; track $index; let first = $first; let last = $last) {
          @if (!last) {
            @if (!first) {
              @if (b.url) {
                <a
                  class="ih-content-breadcrumb ih-content-breadcrumb__link"
                  [attr.href]="overrideHref(b.url)"
                  [routerLink]="overrideRouterLink(b.url)"
                  (click)="onOverrideBreadcrumbClick($event)">
                  {{ b.label }}
                </a>
              } @else {
                <span class="ih-content-breadcrumb ih-content-breadcrumb__link">
                  {{ b.label }}
                </span>
              }
            } @else {
              <span class="ih-content-breadcrumb ih-content-breadcrumb__first">
                {{ b.label }}
              </span>
            }
            <span class="ih-content-breadcrumb ih-content-breadcrumb__separator">></span>
          } @else {
            <span class="ih-content-breadcrumb ih-content-breadcrumb__current">
              {{ b.label }}
            </span>
          }
        }
      } @else {
        <!-- ✅ Fallback to route-based breadcrumbs (Angular routes) -->
        @if (breadcrumb$ | async; as breadcrumbs) {
          @if (breadcrumbs.length > 0) {
            @for (breadcrumb of breadcrumbs; track $index; let first = $first; let last = $last) {
              @if (!last) {
                @if (!first) {
                  <a class="ih-content-breadcrumb ih-content-breadcrumb__link" [routerLink]="breadcrumb.url">
                    {{ breadcrumb.label }}
                  </a>
                } @else {
                  <span class="ih-content-breadcrumb ih-content-breadcrumb__first">
                    {{ breadcrumb.label }}
                  </span>
                }
                <span class="ih-content-breadcrumb ih-content-breadcrumb__separator">></span>
              } @else {
                <span class="ih-content-breadcrumb ih-content-breadcrumb__current">
                  {{ breadcrumb.label }}
                </span>
              }
            }
          } @else {
            <span class="ih-content-breadcrumb ih-content-breadcrumb__first">Home</span>
          }
        } @else {
          <span class="ih-content-breadcrumb ih-content-breadcrumb__first">Home</span>
        }
      }
    </div>

    <div class="ih-content-body scroll scroll-y">
      <router-outlet />
    </div>
  `, isInline: true, dependencies: [{ kind: "directive", type: RouterOutlet, selector: "router-outlet", inputs: ["name", "routerOutletData"], outputs: ["activate", "deactivate", "attach", "detach"], exportAs: ["outlet"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "pipe", type: AsyncPipe, name: "async" }] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHContent, decorators: [{
            type: Component,
            args: [{
                    selector: 'ih-content',
                    standalone: true,
                    imports: [RouterOutlet, AsyncPipe, RouterLink],
                    template: `
    <div class="ih-content-header">
      <a class="i-clickable" (click)="toggleSidebar()">
        @if (sidebarVisibility) {
          <img alt="sidebar-left" src="svgs/sidebar-left.svg" />
        } @else {
          <img alt="sidebar-right" src="svgs/sidebar-right.svg" />
        }
      </a>

      <!-- ✅ title override reacts immediately -->
      <h1>{{ shell.titleOverride() || (pageTitle$ | async) || 'Insight' }}</h1>
    </div>

    <div class="ih-content-breadcrumbs">
      @let override = shell.breadcrumbsOverride();

      @if (override && override.length > 0) {
        @for (b of override; track $index; let first = $first; let last = $last) {
          @if (!last) {
            @if (!first) {
              @if (b.url) {
                <a
                  class="ih-content-breadcrumb ih-content-breadcrumb__link"
                  [attr.href]="overrideHref(b.url)"
                  [routerLink]="overrideRouterLink(b.url)"
                  (click)="onOverrideBreadcrumbClick($event)">
                  {{ b.label }}
                </a>
              } @else {
                <span class="ih-content-breadcrumb ih-content-breadcrumb__link">
                  {{ b.label }}
                </span>
              }
            } @else {
              <span class="ih-content-breadcrumb ih-content-breadcrumb__first">
                {{ b.label }}
              </span>
            }
            <span class="ih-content-breadcrumb ih-content-breadcrumb__separator">></span>
          } @else {
            <span class="ih-content-breadcrumb ih-content-breadcrumb__current">
              {{ b.label }}
            </span>
          }
        }
      } @else {
        <!-- ✅ Fallback to route-based breadcrumbs (Angular routes) -->
        @if (breadcrumb$ | async; as breadcrumbs) {
          @if (breadcrumbs.length > 0) {
            @for (breadcrumb of breadcrumbs; track $index; let first = $first; let last = $last) {
              @if (!last) {
                @if (!first) {
                  <a class="ih-content-breadcrumb ih-content-breadcrumb__link" [routerLink]="breadcrumb.url">
                    {{ breadcrumb.label }}
                  </a>
                } @else {
                  <span class="ih-content-breadcrumb ih-content-breadcrumb__first">
                    {{ breadcrumb.label }}
                  </span>
                }
                <span class="ih-content-breadcrumb ih-content-breadcrumb__separator">></span>
              } @else {
                <span class="ih-content-breadcrumb ih-content-breadcrumb__current">
                  {{ breadcrumb.label }}
                </span>
              }
            }
          } @else {
            <span class="ih-content-breadcrumb ih-content-breadcrumb__first">Home</span>
          }
        } @else {
          <span class="ih-content-breadcrumb ih-content-breadcrumb__first">Home</span>
        }
      }
    </div>

    <div class="ih-content-body scroll scroll-y">
      <router-outlet />
    </div>
  `
                }]
        }], propDecorators: { onSidebarToggled: [{ type: i0.Output, args: ["onSidebarToggled"] }] } });
class IHMenu {
    constructor() {
        this.menu = input(undefined, ...(ngDevMode ? [{ debugName: "menu" }] : /* istanbul ignore next */ []));
        this.selectedMenuId = input(null, ...(ngDevMode ? [{ debugName: "selectedMenuId" }] : /* istanbul ignore next */ []));
        this.filter = input('', ...(ngDevMode ? [{ debugName: "filter" }] : /* istanbul ignore next */ []));
        this.clicked = output();
        this.menus = viewChildren(IHMenu, ...(ngDevMode ? [{ debugName: "menus" }] : /* istanbul ignore next */ []));
        // the actual clickable DOM element (only on leaf items)
        this.menuItemRef = viewChild('menuItem', ...(ngDevMode ? [{ debugName: "menuItemRef" }] : /* istanbul ignore next */ []));
        /** only true for the *leaf* menu that matches selectedMenuId */
        this.isSelected = computed(() => {
            const menuVal = this.menu();
            if (!menuVal)
                return false;
            const matchesId = menuVal.menuId === this.selectedMenuId();
            if (!matchesId)
                return false;
            const children = menuVal.child ?? [];
            const hasChildren = children.length > 0;
            // keep selection only on "leaf" items (same rule as flattenNavigableMenus)
            const isLeaf = +menuVal.menuTypeId === 3 && (!hasChildren || menuVal.visibility === 'no-child');
            return isLeaf;
        }, ...(ngDevMode ? [{ debugName: "isSelected" }] : /* istanbul ignore next */ []));
        // Watch for selectedMenuId changes and scroll into view
        effect(() => {
            if (this.isSelected()) {
                const ref = this.menuItemRef();
                if (ref) {
                    ref.nativeElement.scrollIntoView({
                        block: 'nearest',
                        behavior: 'smooth'
                    });
                }
            }
        });
    }
    indent(level) {
        const n = Math.max(0, Number(level) || 0);
        // return [0,1,2,...] so each item is stable and unique
        return Array.from({ length: n }, (_, i) => i);
    }
    click() {
        const menuVal = this.menu();
        if (!menuVal)
            return;
        if (menuVal.visibility !== 'no-child') {
            if (menuVal.visibility === 'expanded') {
                menuVal.visibility = 'collapsed';
            }
            else {
                menuVal.visibility = 'expanded';
            }
        }
        else {
            this.clicked.emit(menuVal);
        }
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHMenu, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IHMenu, isStandalone: true, selector: "ih-menu", inputs: { menu: { classPropertyName: "menu", publicName: "menu", isSignal: true, isRequired: false, transformFunction: null }, selectedMenuId: { classPropertyName: "selectedMenuId", publicName: "selectedMenuId", isSignal: true, isRequired: false, transformFunction: null }, filter: { classPropertyName: "filter", publicName: "filter", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { clicked: "clicked" }, host: { attributes: { "data-ih-menu": "" } }, viewQueries: [{ propertyName: "menus", predicate: IHMenu, descendants: true, isSignal: true }, { propertyName: "menuItemRef", first: true, predicate: ["menuItem"], descendants: true, isSignal: true }], ngImport: i0, template: `
    @if (menu()) {
      @let menuVal = menu()!;
      @let hasChild = !!menuVal.child?.length;
      <li [class.is-module]="menuVal.menuTypeId === 2" [ngClass]="+menuVal.menuTypeId === 2 ? menuVal.visibility : ''">
        @if (+menuVal.menuTypeId === 2) {
          <small [innerHTML]="menuVal.menuName | highlight: filter()"></small>
        } @else if (+menuVal.menuTypeId === 3) {
          @if (hasChild) {
            <!-- group with children -->
            <div (click)="click()">
              @if (menuVal.level > 0) {
                @for (i of indent(menuVal.level); track i) {
                  <span></span>
                }
              }
              <i [class]="menuVal.icon"></i>
              <h6 [innerHTML]="menuVal.menuName | highlight: filter()"></h6>
              <i [ngClass]="menuVal.visibility === 'expanded' ? 'fas fa-angle-up' : 'fas fa-angle-down'"></i>
            </div>
          } @else {
            <!-- leaf items: add #menuItem and is-selected -->
            @if (menuVal.applicationCode === 'INS') {
              <a #menuItem [class.is-selected]="isSelected()" [href]="menuVal.applicationUrl">
                @if (menuVal.level > 0) {
                  @for (i of indent(menuVal.level); track i) {
                    <span></span>
                  }
                }
                <i [class]="menuVal.icon"></i>
                <h6 [innerHTML]="menuVal.menuName | highlight: filter()"></h6>
              </a>
            } @else {
              <a
                #menuItem
                [class.is-selected]="isSelected()"
                [queryParamsHandling]="'merge'"
                [routerLink]="menuVal.route">
                @if (menuVal.level > 0) {
                  @for (i of indent(menuVal.level); track i) {
                    <span></span>
                  }
                }
                <i [class]="menuVal.icon"></i>
                <h6 [innerHTML]="menuVal.menuName | highlight: filter()"></h6>
              </a>
            }
          }
        }

        @if (hasChild) {
          <ul [ngClass]="menuVal.menuTypeId === 3 ? menuVal.visibility : ''">
            @for (m of menuVal.child; track m.menuId) {
              <ih-menu [filter]="filter()" [menu]="m" [selectedMenuId]="selectedMenuId()" />
            }
          </ul>
        }
      </li>
    }
  `, isInline: true, dependencies: [{ kind: "component", type: IHMenu, selector: "ih-menu", inputs: ["menu", "selectedMenuId", "filter"], outputs: ["clicked"] }, { kind: "directive", type: NgClass, selector: "[ngClass]", inputs: ["class", "ngClass"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "pipe", type: IHighlightPipe, name: "highlight" }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHMenu, decorators: [{
            type: Component,
            args: [{
                    selector: 'ih-menu',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [NgClass, RouterLink, IHighlightPipe],
                    host: { 'data-ih-menu': '' },
                    template: `
    @if (menu()) {
      @let menuVal = menu()!;
      @let hasChild = !!menuVal.child?.length;
      <li [class.is-module]="menuVal.menuTypeId === 2" [ngClass]="+menuVal.menuTypeId === 2 ? menuVal.visibility : ''">
        @if (+menuVal.menuTypeId === 2) {
          <small [innerHTML]="menuVal.menuName | highlight: filter()"></small>
        } @else if (+menuVal.menuTypeId === 3) {
          @if (hasChild) {
            <!-- group with children -->
            <div (click)="click()">
              @if (menuVal.level > 0) {
                @for (i of indent(menuVal.level); track i) {
                  <span></span>
                }
              }
              <i [class]="menuVal.icon"></i>
              <h6 [innerHTML]="menuVal.menuName | highlight: filter()"></h6>
              <i [ngClass]="menuVal.visibility === 'expanded' ? 'fas fa-angle-up' : 'fas fa-angle-down'"></i>
            </div>
          } @else {
            <!-- leaf items: add #menuItem and is-selected -->
            @if (menuVal.applicationCode === 'INS') {
              <a #menuItem [class.is-selected]="isSelected()" [href]="menuVal.applicationUrl">
                @if (menuVal.level > 0) {
                  @for (i of indent(menuVal.level); track i) {
                    <span></span>
                  }
                }
                <i [class]="menuVal.icon"></i>
                <h6 [innerHTML]="menuVal.menuName | highlight: filter()"></h6>
              </a>
            } @else {
              <a
                #menuItem
                [class.is-selected]="isSelected()"
                [queryParamsHandling]="'merge'"
                [routerLink]="menuVal.route">
                @if (menuVal.level > 0) {
                  @for (i of indent(menuVal.level); track i) {
                    <span></span>
                  }
                }
                <i [class]="menuVal.icon"></i>
                <h6 [innerHTML]="menuVal.menuName | highlight: filter()"></h6>
              </a>
            }
          }
        }

        @if (hasChild) {
          <ul [ngClass]="menuVal.menuTypeId === 3 ? menuVal.visibility : ''">
            @for (m of menuVal.child; track m.menuId) {
              <ih-menu [filter]="filter()" [menu]="m" [selectedMenuId]="selectedMenuId()" />
            }
          </ul>
        }
      </li>
    }
  `
                }]
        }], ctorParameters: () => [], propDecorators: { menu: [{ type: i0.Input, args: [{ isSignal: true, alias: "menu", required: false }] }], selectedMenuId: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectedMenuId", required: false }] }], filter: [{ type: i0.Input, args: [{ isSignal: true, alias: "filter", required: false }] }], clicked: [{ type: i0.Output, args: ["clicked"] }], menus: [{ type: i0.ViewChildren, args: [i0.forwardRef(() => IHMenu), { isSignal: true }] }], menuItemRef: [{ type: i0.ViewChild, args: ['menuItem', { isSignal: true }] }] } });
class IHSidebar {
    constructor() {
        this.router = inject(Router);
        /* ---------------------------
         * INPUTS (from parent)
         * --------------------------- */
        this.user$ = input.required(...(ngDevMode ? [{ debugName: "user$" }] : /* istanbul ignore next */ []));
        this.menusInput$ = input.required(...(ngDevMode ? [{ debugName: "menusInput$" }] : /* istanbul ignore next */ []));
        this.visible = input(true, ...(ngDevMode ? [{ debugName: "visible" }] : /* istanbul ignore next */ []));
        this.footerText = input('Insight Local', ...(ngDevMode ? [{ debugName: "footerText" }] : /* istanbul ignore next */ []));
        this.queryParams = {};
        this.menuSearch = new FormControl('');
        this.menuFilter = signal('', ...(ngDevMode ? [{ debugName: "menuFilter" }] : /* istanbul ignore next */ []));
        this.keyboardNavActive = signal(false, ...(ngDevMode ? [{ debugName: "keyboardNavActive" }] : /* istanbul ignore next */ []));
        this.selectedIndex = signal(null, ...(ngDevMode ? [{ debugName: "selectedIndex" }] : /* istanbul ignore next */ []));
        this.selectedMenuId = signal(null, ...(ngDevMode ? [{ debugName: "selectedMenuId" }] : /* istanbul ignore next */ []));
        this.navigableMenus = [];
        // Initialize on construction
        effect(() => {
            const menusInput = this.menusInput$();
            this.originalMenus$ = menusInput.pipe(shareReplay(1));
            this.buildMenusStream();
        });
        // Initialize query params and filter
        const searchParams = new URLSearchParams(window.location.search);
        const initialQueryParams = {};
        searchParams.forEach((value, key) => {
            initialQueryParams[key] = value;
        });
        this.queryParams = initialQueryParams;
        const initialFilter = this.queryParams['menu-filter'] ?? '';
        this.menuFilter.set(initialFilter);
        this.menuSearch.setValue(initialFilter, { emitEvent: false });
    }
    buildMenusStream() {
        let firstEmission = true;
        const filter$ = this.menuSearch.valueChanges.pipe(startWith(this.menuSearch.value ?? ''), map((v) => (v ?? '').trim()), tap((term) => {
            this.menuFilter.set(term);
            if (firstEmission) {
                firstEmission = false;
                return;
            }
            this.updateUrl();
        }));
        this.menus$ = combineLatest([this.originalMenus$, filter$]).pipe(map(([menus, term]) => this.filterMenuTree(menus, term)), tap((filteredMenus) => this.updateNavigableMenus(filteredMenus)), shareReplay(1));
    }
    filterMenuTree(menus, rawTerm) {
        const term = (rawTerm ?? '').trim().toLowerCase();
        if (!term)
            return menus;
        const filtered = [];
        for (const menu of menus) {
            const result = this.filterMenuBranch(menu, term);
            if (result)
                filtered.push(result);
        }
        return filtered;
    }
    filterMenuBranch(menu, term) {
        const name = (menu.menuName ?? '').toLowerCase();
        const selfMatches = name.includes(term);
        const originalChildren = menu.child ?? [];
        const filteredChildren = [];
        for (const child of originalChildren) {
            const childResult = this.filterMenuBranch(child, term);
            if (childResult)
                filteredChildren.push(childResult);
        }
        const childMatches = filteredChildren.length > 0;
        if (!selfMatches && !childMatches) {
            return null;
        }
        const childrenToUse = selfMatches ? originalChildren : filteredChildren;
        const cloned = {
            ...menu,
            child: childrenToUse
        };
        if (+cloned.menuTypeId === 3 && (selfMatches || childMatches)) {
            cloned.visibility = 'expanded';
        }
        return cloned;
    }
    updateNavigableMenus(filteredMenus) {
        this.navigableMenus = this.flattenNavigableMenus(filteredMenus);
        const hasFilter = !!this.menuFilter().trim();
        if (!this.navigableMenus.length || !hasFilter) {
            this.keyboardNavActive.set(false);
            this.selectedIndex.set(null);
            this.selectedMenuId.set(null);
            return;
        }
        if (this.keyboardNavActive()) {
            const maxIndex = this.navigableMenus.length - 1;
            let idx = this.selectedIndex();
            if (idx === null || idx < 0 || idx > maxIndex)
                idx = 0;
            this.selectedIndex.set(idx);
            const menu = this.navigableMenus[idx];
            if (menu) {
                this.selectedMenuId.set(menu.menuId);
            }
        }
        else {
            this.selectedIndex.set(null);
            this.selectedMenuId.set(null);
        }
    }
    flattenNavigableMenus(menus) {
        const result = [];
        const visit = (menu) => {
            const children = menu.child ?? [];
            const hasChildren = children.length > 0;
            const isLeafMenu = +menu.menuTypeId === 3 && (!hasChildren || menu.visibility === 'no-child');
            if (isLeafMenu)
                result.push(menu);
            for (const child of children)
                visit(child);
        };
        for (const m of menus)
            visit(m);
        return result;
    }
    onSearchKeyDown(event) {
        if (!this.navigableMenus.length)
            return;
        const hasFilter = !!this.menuFilter().trim();
        if (!hasFilter)
            return;
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            this.ensureKeyboardNavActive(1);
        }
        else if (event.key === 'ArrowUp') {
            event.preventDefault();
            this.ensureKeyboardNavActive(-1);
        }
        else if (event.key === 'Enter') {
            if (!this.keyboardNavActive())
                return;
            event.preventDefault();
            this.activateSelected();
        }
    }
    ensureKeyboardNavActive(delta) {
        if (!this.navigableMenus.length)
            return;
        if (!this.keyboardNavActive()) {
            this.keyboardNavActive.set(true);
            if (delta >= 0) {
                this.selectedIndex.set(0);
                const firstMenu = this.navigableMenus[0];
                if (firstMenu) {
                    this.selectedMenuId.set(firstMenu.menuId);
                }
            }
            else {
                const lastIdx = this.navigableMenus.length - 1;
                this.selectedIndex.set(lastIdx);
                const lastMenu = this.navigableMenus[lastIdx];
                if (lastMenu) {
                    this.selectedMenuId.set(lastMenu.menuId);
                }
            }
            return;
        }
        this.moveSelection(delta);
    }
    moveSelection(delta) {
        const current = this.selectedIndex();
        if (current === null)
            return;
        const maxIndex = this.navigableMenus.length - 1;
        let next = current + delta;
        if (next < 0)
            next = maxIndex;
        else if (next > maxIndex)
            next = 0;
        this.selectedIndex.set(next);
        const nextMenu = this.navigableMenus[next];
        if (nextMenu) {
            this.selectedMenuId.set(nextMenu.menuId);
        }
    }
    activateSelected() {
        const idx = this.selectedIndex();
        if (idx === null || idx < 0 || idx >= this.navigableMenus.length)
            return;
        const menu = this.navigableMenus[idx];
        if (menu) {
            this.navigateToMenu(menu);
        }
    }
    // ✅ NEW: keep menu-filter query param for destination
    menuFilterQueryParams() {
        const term = this.menuFilter().trim();
        return term ? { 'menu-filter': term } : {};
    }
    // ✅ NEW: for external apps, append menu-filter into URL (preserve existing query + hash)
    appendMenuFilterToUrl(raw) {
        const term = this.menuFilter().trim();
        if (!term)
            return raw;
        try {
            // absolute URL
            const u = new URL(raw);
            u.searchParams.set('menu-filter', term);
            return u.toString();
        }
        catch {
            // relative URL
            const origin = window.location.origin;
            const u = new URL(raw, origin);
            u.searchParams.set('menu-filter', term);
            const isAbsolute = /^https?:\/\//i.test(raw);
            return isAbsolute ? u.toString() : `${u.pathname}${u.search}${u.hash}`;
        }
    }
    navigateToMenu(menu) {
        const qp = this.menuFilterQueryParams();
        if (menu.applicationCode === 'INS5' && menu.route) {
            // ✅ preserve current filter when navigating to other routes
            this.router.navigate([menu.route], {
                queryParams: qp,
                queryParamsHandling: 'merge'
            });
        }
        else if (menu.applicationUrl) {
            // ✅ external app: carry menu-filter
            window.location.href = this.appendMenuFilterToUrl(menu.applicationUrl);
        }
    }
    updateUrl() {
        const queryParams = { ...this.queryParams };
        const currentFilter = this.menuFilter().trim();
        if (currentFilter)
            queryParams['menu-filter'] = currentFilter;
        else
            delete queryParams['menu-filter'];
        this.router.navigate([], {
            queryParams,
            queryParamsHandling: 'replace'
        });
        this.queryParams = queryParams;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHSidebar, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IHSidebar, isStandalone: true, selector: "ih-sidebar", inputs: { user$: { classPropertyName: "user$", publicName: "user$", isSignal: true, isRequired: true, transformFunction: null }, menusInput$: { classPropertyName: "menusInput$", publicName: "menusInput$", isSignal: true, isRequired: true, transformFunction: null }, visible: { classPropertyName: "visible", publicName: "visible", isSignal: true, isRequired: false, transformFunction: null }, footerText: { classPropertyName: "footerText", publicName: "footerText", isSignal: true, isRequired: false, transformFunction: null } }, host: { properties: { "class.hidden": "!visible()" } }, ngImport: i0, template: `
    @let user = user$() | async;
    <div class="ih-sidebar-header">
      @if (user) {
        <div class="user-image">
          <img alt="User Image" [src]="user.userImagePath" />
        </div>
        <div class="user-info">
          <small class="text-subtle">{{ user.employeeCode }}</small>
          <h6>{{ user.fullName }}</h6>
        </div>
      }
    </div>

    <div class="ih-sidebar-search">
      <input
        class="form-control"
        placeholder="Search Menu.."
        [formControl]="menuSearch"
        (keydown)="onSearchKeyDown($event)" />
    </div>

    <div class="ih-sidebar-body scroll scroll-y">
      @let menus = menus$ | async;
      <ul>
        @for (m of menus; track m.menuId) {
          <ih-menu [filter]="menuFilter()" [menu]="m" [selectedMenuId]="selectedMenuId()" />
        }
      </ul>
    </div>

    <div class="ih-sidebar-footer">
      <small>{{ footerText() }}</small>
    </div>
  `, isInline: true, dependencies: [{ kind: "component", type: IHMenu, selector: "ih-menu", inputs: ["menu", "selectedMenuId", "filter"], outputs: ["clicked"] }, { kind: "ngmodule", type: ReactiveFormsModule }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.FormControlDirective, selector: "[formControl]", inputs: ["formControl", "disabled", "ngModel"], outputs: ["ngModelChange"], exportAs: ["ngForm"] }, { kind: "pipe", type: AsyncPipe, name: "async" }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IHSidebar, decorators: [{
            type: Component,
            args: [{
                    selector: 'ih-sidebar',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [AsyncPipe, IHMenu, ReactiveFormsModule],
                    host: {
                        '[class.hidden]': '!visible()'
                    },
                    template: `
    @let user = user$() | async;
    <div class="ih-sidebar-header">
      @if (user) {
        <div class="user-image">
          <img alt="User Image" [src]="user.userImagePath" />
        </div>
        <div class="user-info">
          <small class="text-subtle">{{ user.employeeCode }}</small>
          <h6>{{ user.fullName }}</h6>
        </div>
      }
    </div>

    <div class="ih-sidebar-search">
      <input
        class="form-control"
        placeholder="Search Menu.."
        [formControl]="menuSearch"
        (keydown)="onSearchKeyDown($event)" />
    </div>

    <div class="ih-sidebar-body scroll scroll-y">
      @let menus = menus$ | async;
      <ul>
        @for (m of menus; track m.menuId) {
          <ih-menu [filter]="menuFilter()" [menu]="m" [selectedMenuId]="selectedMenuId()" />
        }
      </ul>
    </div>

    <div class="ih-sidebar-footer">
      <small>{{ footerText() }}</small>
    </div>
  `
                }]
        }], ctorParameters: () => [], propDecorators: { user$: [{ type: i0.Input, args: [{ isSignal: true, alias: "user$", required: true }] }], menusInput$: [{ type: i0.Input, args: [{ isSignal: true, alias: "menusInput$", required: true }] }], visible: [{ type: i0.Input, args: [{ isSignal: true, alias: "visible", required: false }] }], footerText: [{ type: i0.Input, args: [{ isSignal: true, alias: "footerText", required: false }] }] } });

class IPill {
    constructor() {
        /**
         * ✅ Autocomplete for IIconName
         * ✅ Still allow any string (raw FA classes, custom classes, etc.)
         */
        this.icon = input(undefined, ...(ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []));
        this.size = input('md', ...(ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []));
        this.variant = input('default', ...(ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []));
        this.disabled = input(false, { ...(ngDevMode ? { debugName: "disabled" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
        /** show close button */
        this.closable = input(false, { ...(ngDevMode ? { debugName: "closable" } : /* istanbul ignore next */ {}), transform: booleanAttribute });
        this.onClose = output();
        this.onClick = output();
    }
    handleHostClick(e) {
        if (this.disabled()) {
            e.preventDefault();
            e.stopPropagation();
            return;
        }
        // Ignore clicks originating from the close button
        const target = e.target;
        if (target?.closest?.('.i-pill__close'))
            return;
        this.onClick.emit(e);
    }
    handleClose(e) {
        e.preventDefault();
        e.stopPropagation();
        if (this.disabled())
            return;
        this.onClose.emit(e);
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IPill, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: IPill, isStandalone: true, selector: "i-pill", inputs: { icon: { classPropertyName: "icon", publicName: "icon", isSignal: true, isRequired: false, transformFunction: null }, size: { classPropertyName: "size", publicName: "size", isSignal: true, isRequired: false, transformFunction: null }, variant: { classPropertyName: "variant", publicName: "variant", isSignal: true, isRequired: false, transformFunction: null }, disabled: { classPropertyName: "disabled", publicName: "disabled", isSignal: true, isRequired: false, transformFunction: null }, closable: { classPropertyName: "closable", publicName: "closable", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onClose: "onClose", onClick: "onClick" }, host: { listeners: { "click": "handleHostClick($event)" }, properties: { "attr.size": "size()", "attr.variant": "variant()", "attr.aria-disabled": "disabled() ? \"true\" : null" }, classAttribute: "i-pill" }, ngImport: i0, template: `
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
  `, isInline: true, dependencies: [{ kind: "component", type: IIcon, selector: "i-icon", inputs: ["icon", "size"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IPill, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], propDecorators: { icon: [{ type: i0.Input, args: [{ isSignal: true, alias: "icon", required: false }] }], size: [{ type: i0.Input, args: [{ isSignal: true, alias: "size", required: false }] }], variant: [{ type: i0.Input, args: [{ isSignal: true, alias: "variant", required: false }] }], disabled: [{ type: i0.Input, args: [{ isSignal: true, alias: "disabled", required: false }] }], closable: [{ type: i0.Input, args: [{ isSignal: true, alias: "closable", required: false }] }], onClose: [{ type: i0.Output, args: ["onClose"] }], onClick: [{ type: i0.Output, args: ["onClick"] }], handleHostClick: [{
                type: HostListener,
                args: ['click', ['$event']]
            }] } });

class ISection {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISection, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: ISection, isStandalone: true, selector: "i-section", ngImport: i0, template: `<ng-content />`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISection, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [],
                    template: `<ng-content />`,
                }]
        }] });
class ISectionHeader {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionHeader, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: ISectionHeader, isStandalone: true, selector: "i-section-header", ngImport: i0, template: `<h4><ng-content /></h4>`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionHeader, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section-header',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [],
                    template: `<h4><ng-content /></h4>`,
                }]
        }] });
class ISectionSubHeader {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionSubHeader, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: ISectionSubHeader, isStandalone: true, selector: "i-section-sub-header", ngImport: i0, template: `<h6><ng-content /></h6>`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionSubHeader, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section-sub-header',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [],
                    template: `<h6><ng-content /></h6>`,
                }]
        }] });
class ISectionFilter {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionFilter, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: ISectionFilter, isStandalone: true, selector: "i-section-filter", ngImport: i0, template: `<ng-content />`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionFilter, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section-filter',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [],
                    template: `<ng-content />`,
                }]
        }] });
class ISectionBody {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionBody, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: ISectionBody, isStandalone: true, selector: "i-section-body", ngImport: i0, template: `<ng-content />`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionBody, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section-body',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [],
                    template: `<ng-content />`,
                }]
        }] });
class ISectionFooter {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionFooter, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: ISectionFooter, isStandalone: true, selector: "i-section-footer", ngImport: i0, template: `<ng-content />`, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionFooter, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section-footer',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    imports: [],
                    template: `<ng-content />`,
                }]
        }] });
function isTruthyAttr(v) {
    if (v === null || v === undefined)
        return false;
    const s = String(v).trim().toLowerCase();
    if (s === 'false' || s === '0' || s === 'null' || s === 'undefined')
        return false;
    return true;
}
function parseBadge(v) {
    if (!isTruthyAttr(v))
        return { enabled: false, value: null };
    const s = String(v).trim();
    if (s === '' || s.toLowerCase() === 'true')
        return { enabled: true, value: null };
    const n = Number(s);
    if (Number.isFinite(n) && Number.isInteger(n) && n >= 0) {
        return { enabled: true, value: n };
    }
    return { enabled: true, value: null };
}
function parseTabsHeight(v) {
    // null => wrap (default)
    if (v === null || v === undefined)
        return null;
    const s = String(v).trim().toLowerCase();
    if (s === '' || s === 'wrap' || s === 'auto')
        return null;
    // allow "300", "300px"
    if (s.endsWith('px')) {
        const n = Number(s.slice(0, -2).trim());
        return Number.isFinite(n) && n > 0 ? n : null;
    }
    const n = Number(s);
    return Number.isFinite(n) && n > 0 ? n : null;
}
class ISectionTabHeader {
    constructor() {
        this.tpl = viewChild.required('tpl');
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionTabHeader, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.2.0", version: "21.2.18", type: ISectionTabHeader, isStandalone: true, selector: "i-section-tab-header", viewQueries: [{ propertyName: "tpl", first: true, predicate: ["tpl"], descendants: true, isSignal: true }], ngImport: i0, template: `
    <ng-template #tpl>
      <ng-content />
    </ng-template>
  `, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionTabHeader, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section-tab-header',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    template: `
    <ng-template #tpl>
      <ng-content />
    </ng-template>
  `,
                }]
        }], propDecorators: { tpl: [{ type: i0.ViewChild, args: ['tpl', { isSignal: true }] }] } });
class ISectionTabContent {
    constructor() {
        this.tpl = viewChild.required('tpl');
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionTabContent, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.2.0", version: "21.2.18", type: ISectionTabContent, isStandalone: true, selector: "i-section-tab-content", viewQueries: [{ propertyName: "tpl", first: true, predicate: ["tpl"], descendants: true, isSignal: true }], ngImport: i0, template: `
    <ng-template #tpl>
      <ng-content />
    </ng-template>
  `, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionTabContent, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section-tab-content',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    template: `
    <ng-template #tpl>
      <ng-content />
    </ng-template>
  `,
                }]
        }], propDecorators: { tpl: [{ type: i0.ViewChild, args: ['tpl', { isSignal: true }] }] } });
class ISectionTab {
    constructor() {
        this.title = input('', ...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
        this.opened = input(false, { ...(ngDevMode ? { debugName: "opened" } : /* istanbul ignore next */ {}), transform: (v) => v !== null && `${v}` !== 'false' });
        this.badge = input(undefined, { ...(ngDevMode ? { debugName: "badge" } : /* istanbul ignore next */ {}), transform: (v) => {
                const parsed = parseBadge(v);
                this._badgeEnabled.set(parsed.enabled);
                this._badgeValue.set(parsed.value);
                return parsed.enabled ? (parsed.value ?? true) : null;
            } });
        this._badgeEnabled = signal(false, ...(ngDevMode ? [{ debugName: "_badgeEnabled" }] : /* istanbul ignore next */ []));
        this._badgeValue = signal(null, ...(ngDevMode ? [{ debugName: "_badgeValue" }] : /* istanbul ignore next */ []));
        this.headerCmp = contentChild(ISectionTabHeader, ...(ngDevMode ? [{ debugName: "headerCmp" }] : /* istanbul ignore next */ []));
        this.contentCmp = contentChild(ISectionTabContent, ...(ngDevMode ? [{ debugName: "contentCmp" }] : /* istanbul ignore next */ []));
        this.defaultHeaderTpl = viewChild.required('defaultHeaderTpl');
        this.defaultContentTpl = viewChild.required('defaultContentTpl');
        this.headerTpl = signal(null, ...(ngDevMode ? [{ debugName: "headerTpl" }] : /* istanbul ignore next */ []));
        this.contentTpl = signal(null, ...(ngDevMode ? [{ debugName: "contentTpl" }] : /* istanbul ignore next */ []));
        this._active = false;
        // Watch for header/content component changes
        effect(() => {
            const header = this.headerCmp();
            const content = this.contentCmp();
            const defaultHeader = this.defaultHeaderTpl();
            const defaultContent = this.defaultContentTpl();
            this.headerTpl.set(header?.tpl() ?? defaultHeader);
            this.contentTpl.set(content?.tpl() ?? defaultContent);
        });
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionTab, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: ISectionTab, isStandalone: true, selector: "i-section-tab", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: false, transformFunction: null }, opened: { classPropertyName: "opened", publicName: "opened", isSignal: true, isRequired: false, transformFunction: null }, badge: { classPropertyName: "badge", publicName: "badge", isSignal: true, isRequired: false, transformFunction: null } }, queries: [{ propertyName: "headerCmp", first: true, predicate: ISectionTabHeader, descendants: true, isSignal: true }, { propertyName: "contentCmp", first: true, predicate: ISectionTabContent, descendants: true, isSignal: true }], viewQueries: [{ propertyName: "defaultHeaderTpl", first: true, predicate: ["defaultHeaderTpl"], descendants: true, isSignal: true }, { propertyName: "defaultContentTpl", first: true, predicate: ["defaultContentTpl"], descendants: true, isSignal: true }], ngImport: i0, template: `
    <ng-template #defaultHeaderTpl>
      <span class="i-section-tab-title">{{ title() }}</span>

      @if (_badgeEnabled()) {
        <span class="i-section-tab-badge" [class.has-number]="_badgeValue() !== null">
          @if (_badgeValue() !== null) {
            <span class="i-section-tab-badge-number">{{ _badgeValue() }}</span>
          }
        </span>
      }
    </ng-template>

    <ng-template #defaultContentTpl>
      <ng-content />
    </ng-template>
  `, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionTab, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section-tab',
                    standalone: true,
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    template: `
    <ng-template #defaultHeaderTpl>
      <span class="i-section-tab-title">{{ title() }}</span>

      @if (_badgeEnabled()) {
        <span class="i-section-tab-badge" [class.has-number]="_badgeValue() !== null">
          @if (_badgeValue() !== null) {
            <span class="i-section-tab-badge-number">{{ _badgeValue() }}</span>
          }
        </span>
      }
    </ng-template>

    <ng-template #defaultContentTpl>
      <ng-content />
    </ng-template>
  `,
                }]
        }], ctorParameters: () => [], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: false }] }], opened: [{ type: i0.Input, args: [{ isSignal: true, alias: "opened", required: false }] }], badge: [{ type: i0.Input, args: [{ isSignal: true, alias: "badge", required: false }] }], headerCmp: [{ type: i0.ContentChild, args: [i0.forwardRef(() => ISectionTabHeader), { isSignal: true }] }], contentCmp: [{ type: i0.ContentChild, args: [i0.forwardRef(() => ISectionTabContent), { isSignal: true }] }], defaultHeaderTpl: [{ type: i0.ViewChild, args: ['defaultHeaderTpl', { isSignal: true }] }], defaultContentTpl: [{ type: i0.ViewChild, args: ['defaultContentTpl', { isSignal: true }] }] } });
class ISectionTabs {
    constructor() {
        this.tabs = contentChildren(ISectionTab, ...(ngDevMode ? [{ debugName: "tabs" }] : /* istanbul ignore next */ []));
        /** optional controlled mode */
        this.selectedIndex = input(null, ...(ngDevMode ? [{ debugName: "selectedIndex" }] : /* istanbul ignore next */ []));
        /** ✅ standardized output name (Angular + React parity) */
        this.onSelectedIndexChange = output();
        /**
         * height:
         * - "wrap" (default) => content height depends on each tab
         * - "300" / 300 / "300px" => fixed content height (px) + internal scroll
         */
        this.height = input(null, { ...(ngDevMode ? { debugName: "height" } : /* istanbul ignore next */ {}), transform: (v) => {
                this._contentHeightPx.set(parseTabsHeight(v));
                return v;
            } });
        this._contentHeightPx = signal(null, ...(ngDevMode ? [{ debugName: "_contentHeightPx" }] : /* istanbul ignore next */ []));
        this.contentHeightPx = this._contentHeightPx.asReadonly();
        this.isFixedHeight = computed(() => this._contentHeightPx() !== null, ...(ngDevMode ? [{ debugName: "isFixedHeight" }] : /* istanbul ignore next */ []));
        this.tabsArr = [];
        this.activeIndex = 0;
        this.cdr = inject(ChangeDetectorRef);
        this.activeTab = computed(() => this.tabsArr[this.activeIndex] ?? null, ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
        // Watch for tabs changes and sync
        effect(() => {
            const tabsList = this.tabs();
            this.tabsArr = [...tabsList];
            let nextIndex = 0;
            const selectedIdx = this.selectedIndex();
            if (selectedIdx !== null && this.isValidIndex(selectedIdx)) {
                nextIndex = selectedIdx;
            }
            else {
                const openedIndex = this.tabsArr.findIndex((t) => t.opened());
                nextIndex = openedIndex >= 0 ? openedIndex : 0;
            }
            this.setActive(nextIndex, false);
            this.cdr.markForCheck();
        });
    }
    activate(index) {
        this.setActive(index, true);
        this.cdr.markForCheck();
    }
    activateByTab(tab) {
        const index = this.tabsArr.indexOf(tab);
        this.activate(index);
    }
    setActive(index, emit) {
        if (!this.isValidIndex(index))
            return;
        this.activeIndex = index;
        this.tabsArr.forEach((t, i) => (t._active = i === index));
        if (emit) {
            this.onSelectedIndexChange.emit(index);
        }
    }
    isValidIndex(index) {
        return Number.isInteger(index) && index >= 0 && index < this.tabsArr.length;
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionTabs, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.18", type: ISectionTabs, isStandalone: true, selector: "i-section-tabs", inputs: { selectedIndex: { classPropertyName: "selectedIndex", publicName: "selectedIndex", isSignal: true, isRequired: false, transformFunction: null }, height: { classPropertyName: "height", publicName: "height", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { onSelectedIndexChange: "onSelectedIndexChange" }, queries: [{ propertyName: "tabs", predicate: ISectionTab, isSignal: true }], ngImport: i0, template: `
    <div class="i-section-tabs-headers" role="tablist">
      @for (tab of tabsArr; track tab) {
        <button
          class="i-section-tabs-header"
          role="tab"
          type="button"
          [attr.aria-selected]="tab._active"
          [attr.tabindex]="tab._active ? 0 : -1"
          [class.active]="tab._active"
          (click)="activateByTab(tab)"
        >
          <ng-container [ngTemplateOutlet]="tab.headerTpl()" />
        </button>
      }
    </div>

    <div
      class="i-section-tabs-content"
      [class.scroll]="isFixedHeight()"
      [class.scroll-y]="isFixedHeight()"
      [style.height.px]="contentHeightPx()"
    >
      @if (activeTab(); as tab) {
        <ng-container [ngTemplateOutlet]="tab.contentTpl()" />
      }
    </div>
  `, isInline: true, dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: i1$1.NgTemplateOutlet, selector: "[ngTemplateOutlet]", inputs: ["ngTemplateOutletContext", "ngTemplateOutlet", "ngTemplateOutletInjector"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionTabs, decorators: [{
            type: Component,
            args: [{
                    selector: 'i-section-tabs',
                    standalone: true,
                    imports: [CommonModule],
                    changeDetection: ChangeDetectionStrategy.OnPush,
                    template: `
    <div class="i-section-tabs-headers" role="tablist">
      @for (tab of tabsArr; track tab) {
        <button
          class="i-section-tabs-header"
          role="tab"
          type="button"
          [attr.aria-selected]="tab._active"
          [attr.tabindex]="tab._active ? 0 : -1"
          [class.active]="tab._active"
          (click)="activateByTab(tab)"
        >
          <ng-container [ngTemplateOutlet]="tab.headerTpl()" />
        </button>
      }
    </div>

    <div
      class="i-section-tabs-content"
      [class.scroll]="isFixedHeight()"
      [class.scroll-y]="isFixedHeight()"
      [style.height.px]="contentHeightPx()"
    >
      @if (activeTab(); as tab) {
        <ng-container [ngTemplateOutlet]="tab.contentTpl()" />
      }
    </div>
  `,
                }]
        }], ctorParameters: () => [], propDecorators: { tabs: [{ type: i0.ContentChildren, args: [i0.forwardRef(() => ISectionTab), { isSignal: true }] }], selectedIndex: [{ type: i0.Input, args: [{ isSignal: true, alias: "selectedIndex", required: false }] }], onSelectedIndexChange: [{ type: i0.Output, args: ["onSelectedIndexChange"] }], height: [{ type: i0.Input, args: [{ isSignal: true, alias: "height", required: false }] }] } });
class ISectionModule {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionModule, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "21.2.18", ngImport: i0, type: ISectionModule, imports: [ISection, ISectionHeader, ISectionSubHeader, ISectionFilter, ISectionBody, ISectionFooter, ISectionTabs, ISectionTab, ISectionTabHeader, ISectionTabContent], exports: [ISection, ISectionHeader, ISectionSubHeader, ISectionFilter, ISectionBody, ISectionFooter, ISectionTabs, ISectionTab, ISectionTabHeader, ISectionTabContent] }); }
    static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionModule, imports: [ISectionTabs] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: ISectionModule, decorators: [{
            type: NgModule,
            args: [{
                    imports: [
                        ISection,
                        ISectionHeader,
                        ISectionSubHeader,
                        ISectionFilter,
                        ISectionBody,
                        ISectionFooter,
                        ISectionTabs,
                        ISectionTab,
                        ISectionTabHeader,
                        ISectionTabContent,
                    ],
                    exports: [
                        ISection,
                        ISectionHeader,
                        ISectionSubHeader,
                        ISectionFilter,
                        ISectionBody,
                        ISectionFooter,
                        ISectionTabs,
                        ISectionTab,
                        ISectionTabHeader,
                        ISectionTabContent,
                    ],
                }]
        }] });

const INTERACTIVE_SELECTOR_PARTS = [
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
];
const INTERACTIVE_SELECTOR = INTERACTIVE_SELECTOR_PARTS.join(',');
class IToggle {
    constructor() {
        this.disabled = false;
        this.labelPosition = 'right';
        this.size = 'md';
        this.checked = false;
        this.onChange = new EventEmitter();
        this.onTouched = new EventEmitter();
        this.baseClass = true;
        this.cvaOnChange = () => { };
        this.cvaOnTouched = () => { };
    }
    get activeClass() {
        return this.checked;
    }
    get disabledClass() {
        return this.disabled;
    }
    get labelLeftClass() {
        return this.labelPosition === 'left';
    }
    get toggleHeight() {
        return this.size !== 'md' ? `var(--i-size-${this.size})` : null;
    }
    get toggleWidth() {
        return this.size !== 'md' ? `calc(var(--i-size-${this.size}) * 1.75)` : null;
    }
    get toggleHandleSize() {
        return this.size !== 'md' ? `calc(var(--i-size-${this.size}) - (var(--i-toggle-padding) * 2))` : null;
    }
    writeValue(value) {
        this.checked = !!value;
        if (this.inputRef) {
            this.inputRef.nativeElement.checked = this.checked;
        }
    }
    registerOnChange(fn) {
        this.cvaOnChange = fn;
    }
    registerOnTouched(fn) {
        this.cvaOnTouched = fn;
    }
    setDisabledState(isDisabled) {
        this.disabled = isDisabled;
        if (this.inputRef) {
            this.inputRef.nativeElement.disabled = isDisabled;
        }
    }
    handleNativeChange(e) {
        if (this.disabled) {
            return;
        }
        const input = e.target;
        const next = !!input.checked;
        this.checked = next;
        this.cvaOnChange(next);
        this.onChange.emit(next);
    }
    handleBlur() {
        this.cvaOnTouched();
        this.onTouched.emit();
    }
    isInteractiveElement(el) {
        if (!el) {
            return false;
        }
        const tag = el.tagName.toLowerCase();
        if (tag === 'a' ||
            tag === 'button' ||
            tag === 'input' ||
            tag === 'textarea' ||
            tag === 'select' ||
            tag === 'label') {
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
    onHostClick(e) {
        if (this.disabled) {
            return;
        }
        const target = e.target;
        if (target?.tagName.toLowerCase() === 'input') {
            return;
        }
        if (target && (this.isInteractiveElement(target) || target.closest(INTERACTIVE_SELECTOR))) {
            return;
        }
        this.inputRef.nativeElement.click();
    }
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IToggle, deps: [], target: i0.ɵɵFactoryTarget.Component }); }
    static { this.ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.18", type: IToggle, isStandalone: true, selector: "i-toggle", inputs: { disabled: "disabled", labelPosition: "labelPosition", size: "size" }, outputs: { onChange: "onChange", onTouched: "onTouched" }, host: { listeners: { "click": "onHostClick($event)" }, properties: { "class.i-toggle": "this.baseClass", "class.i-toggle__active": "this.activeClass", "class.i-toggle__disabled": "this.disabledClass", "class.i-toggle__label-left": "this.labelLeftClass", "style.--i-toggle-height": "this.toggleHeight", "style.--i-toggle-width": "this.toggleWidth", "style.--i-toggle-handle-size": "this.toggleHandleSize" } }, providers: [
            {
                provide: NG_VALUE_ACCESSOR,
                useExisting: forwardRef(() => IToggle),
                multi: true
            }
        ], viewQueries: [{ propertyName: "inputRef", first: true, predicate: ["input"], descendants: true, static: true }], ngImport: i0, template: `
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
  `, isInline: true, changeDetection: i0.ChangeDetectionStrategy.OnPush }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IToggle, decorators: [{
            type: Component,
            args: [{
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
                }]
        }], propDecorators: { disabled: [{
                type: Input
            }], labelPosition: [{
                type: Input
            }], size: [{
                type: Input
            }], onChange: [{
                type: Output
            }], onTouched: [{
                type: Output
            }], inputRef: [{
                type: ViewChild,
                args: ['input', { static: true }]
            }], baseClass: [{
                type: HostBinding,
                args: ['class.i-toggle']
            }], activeClass: [{
                type: HostBinding,
                args: ['class.i-toggle__active']
            }], disabledClass: [{
                type: HostBinding,
                args: ['class.i-toggle__disabled']
            }], labelLeftClass: [{
                type: HostBinding,
                args: ['class.i-toggle__label-left']
            }], toggleHeight: [{
                type: HostBinding,
                args: ['style.--i-toggle-height']
            }], toggleWidth: [{
                type: HostBinding,
                args: ['style.--i-toggle-width']
            }], toggleHandleSize: [{
                type: HostBinding,
                args: ['style.--i-toggle-handle-size']
            }], onHostClick: [{
                type: HostListener,
                args: ['click', ['$event']]
            }] } });

class IUI {
    static { this.ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IUI, deps: [], target: i0.ɵɵFactoryTarget.NgModule }); }
    static { this.ɵmod = i0.ɵɵngDeclareNgModule({ minVersion: "14.0.0", version: "21.2.18", ngImport: i0, type: IUI, imports: [IAvatar,
            IButton,
            ICardModule,
            ICodeViewerModule,
            IDatepicker,
            IFCDatepicker,
            IDialogModule,
            IGridModule,
            IHContent,
            IHSidebar,
            IIcon,
            IInputModule,
            ILoading,
            ISectionModule,
            ISelect,
            IFCSelect,
            ITextArea,
            IFCTextArea,
            IToggle,
            IPill], exports: [IAvatar,
            IButton,
            ICardModule,
            ICodeViewerModule,
            IDatepicker,
            IFCDatepicker,
            IDialogModule,
            IGridModule,
            IHContent,
            IHSidebar,
            IIcon,
            IInputModule,
            ILoading,
            ISectionModule,
            ISelect,
            IFCSelect,
            ITextArea,
            IFCTextArea,
            IToggle,
            IPill] }); }
    static { this.ɵinj = i0.ɵɵngDeclareInjector({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IUI, imports: [ICardModule,
            ICodeViewerModule,
            IDialogModule,
            IGridModule,
            IHSidebar,
            IInputModule,
            ISectionModule, ICardModule,
            ICodeViewerModule,
            IDialogModule,
            IGridModule,
            IInputModule,
            ISectionModule] }); }
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.18", ngImport: i0, type: IUI, decorators: [{
            type: NgModule,
            args: [{
                    imports: [
                        IAvatar,
                        IButton,
                        ICardModule,
                        ICodeViewerModule,
                        IDatepicker,
                        IFCDatepicker,
                        IDialogModule,
                        IGridModule,
                        IHContent,
                        IHSidebar,
                        IIcon,
                        IInputModule,
                        ILoading,
                        ISectionModule,
                        ISelect,
                        IFCSelect,
                        ITextArea,
                        IFCTextArea,
                        IToggle,
                        IPill
                    ],
                    exports: [
                        IAvatar,
                        IButton,
                        ICardModule,
                        ICodeViewerModule,
                        IDatepicker,
                        IFCDatepicker,
                        IDialogModule,
                        IGridModule,
                        IHContent,
                        IHSidebar,
                        IIcon,
                        IInputModule,
                        ILoading,
                        ISectionModule,
                        ISelect,
                        IFCSelect,
                        ITextArea,
                        IFCTextArea,
                        IToggle,
                        IPill
                    ]
                }]
        }] });

/**
 * Generated bundle index. Do not edit.
 */

export { IAlert, IAlertService, IAvatar, IButton, ICard, ICardBody, ICardFooter, ICardImage, ICardModule, ICodeViewer, ICodeViewerModule, IConfirm, IConfirmService, IDatepicker, IDialog, IDialogCloseDirective, IDialogContainer, IDialogModule, IDialogOutlet, IDialogRef, IDialogService, IFCDatepicker, IFCInput, IFCSelect, IFCTextArea, IGrid, IGridCell, IGridCellDefDirective, IGridColumn, IGridColumnGroup, IGridCustomColumn, IGridDataSource, IGridExpandableRow, IGridHeaderCell, IGridHeaderCellDefDirective, IGridHeaderCellGroup, IGridHeaderCellGroupColumns, IGridHeaderRowDirective, IGridModule, IGridRowDefDirective, IGridRowDirective, IGridViewport, IHContent, IHMenu, IHSidebar, IHTitleBreadcrumbService, IHighlightPipe, IIcon, IInput, IInputAddon, IInputMaskDirective, IInputModule, ILoading, IPaginator, IPill, ISection, ISectionBody, ISectionFilter, ISectionFooter, ISectionHeader, ISectionModule, ISectionSubHeader, ISectionTab, ISectionTabContent, ISectionTabHeader, ISectionTabs, ISelect, ISelectOptionDefDirective, ITextArea, IToggle, IUI, I_DIALOG_DATA, I_GRID_DECLARATIONS, I_ICON_NAMES, I_ICON_SIZES, isControlRequired, resolveControlErrorMessage };
//# sourceMappingURL=insight-ui.mjs.map
