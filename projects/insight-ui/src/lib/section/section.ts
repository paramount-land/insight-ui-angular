import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  contentChild,
  contentChildren,
  effect,
  inject,
  input,
  NgModule,
  output,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'i-section',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<ng-content />`,
})
export class ISection {}

@Component({
  selector: 'i-section-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<h4><ng-content /></h4>`,
})
export class ISectionHeader {}

@Component({
  selector: 'i-section-sub-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<h6><ng-content /></h6>`,
})
export class ISectionSubHeader {}

@Component({
  selector: 'i-section-filter',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<ng-content />`,
})
export class ISectionFilter {}

@Component({
  selector: 'i-section-body',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<ng-content />`,
})
export class ISectionBody {}

@Component({
  selector: 'i-section-footer',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [],
  template: `<ng-content />`,
})
export class ISectionFooter {}

function isTruthyAttr(v: any): boolean {
  if (v === null || v === undefined) return false;
  const s = String(v).trim().toLowerCase();
  if (s === 'false' || s === '0' || s === 'null' || s === 'undefined') return false;
  return true;
}

function parseBadge(v: any): { enabled: boolean; value: number | null } {
  if (!isTruthyAttr(v)) return { enabled: false, value: null };

  const s = String(v).trim();
  if (s === '' || s.toLowerCase() === 'true') return { enabled: true, value: null };

  const n = Number(s);
  if (Number.isFinite(n) && Number.isInteger(n) && n >= 0) {
    return { enabled: true, value: n };
  }

  return { enabled: true, value: null };
}

function parseTabsHeight(v: any): number | null {
  // null => wrap (default)
  if (v === null || v === undefined) return null;

  const s = String(v).trim().toLowerCase();
  if (s === '' || s === 'wrap' || s === 'auto') return null;

  // allow "300", "300px"
  if (s.endsWith('px')) {
    const n = Number(s.slice(0, -2).trim());
    return Number.isFinite(n) && n > 0 ? n : null;
  }

  const n = Number(s);
  return Number.isFinite(n) && n > 0 ? n : null;
}

@Component({
  selector: 'i-section-tab-header',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #tpl>
      <ng-content />
    </ng-template>
  `,
})
export class ISectionTabHeader {
  tpl = viewChild.required<TemplateRef<unknown>>('tpl');
}

@Component({
  selector: 'i-section-tab-content',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <ng-template #tpl>
      <ng-content />
    </ng-template>
  `,
})
export class ISectionTabContent {
  tpl = viewChild.required<TemplateRef<unknown>>('tpl');
}

@Component({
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
})
export class ISectionTab {
  title = input('');
  opened = input(false, { transform: (v: any) => v !== null && `${v}` !== 'false' });

  badge = input(undefined, {
    transform: (v: any) => {
      const parsed = parseBadge(v);
      this._badgeEnabled.set(parsed.enabled);
      this._badgeValue.set(parsed.value);
      return parsed.enabled ? (parsed.value ?? true) : null;
    }
  });

  _badgeEnabled = signal(false);
  _badgeValue = signal<number | null>(null);

  headerCmp = contentChild(ISectionTabHeader);
  contentCmp = contentChild(ISectionTabContent);

  defaultHeaderTpl = viewChild.required<TemplateRef<unknown>>('defaultHeaderTpl');
  defaultContentTpl = viewChild.required<TemplateRef<unknown>>('defaultContentTpl');

  headerTpl = signal<TemplateRef<unknown> | null>(null);
  contentTpl = signal<TemplateRef<unknown> | null>(null);

  _active = false;

  constructor() {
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
}

@Component({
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
})
export class ISectionTabs {
  tabs = contentChildren(ISectionTab);

  /** optional controlled mode */
  selectedIndex = input<number | null>(null);

  /** ✅ standardized output name (Angular + React parity) */
  readonly onSelectedIndexChange = output<number>();

  /**
   * height:
   * - "wrap" (default) => content height depends on each tab
   * - "300" / 300 / "300px" => fixed content height (px) + internal scroll
   */
  height = input(null as any, {
    transform: (v: any) => {
      this._contentHeightPx.set(parseTabsHeight(v));
      return v;
    }
  });

  private _contentHeightPx = signal<number | null>(null);

  contentHeightPx = this._contentHeightPx.asReadonly();

  isFixedHeight = computed(() => this._contentHeightPx() !== null);

  tabsArr: ISectionTab[] = [];
  activeIndex = 0;

  private readonly cdr = inject(ChangeDetectorRef);

  activeTab = computed(() => this.tabsArr[this.activeIndex] ?? null);

  constructor() {
    // Watch for tabs changes and sync
    effect(() => {
      const tabsList = this.tabs();
      this.tabsArr = [...tabsList];

      let nextIndex = 0;

      const selectedIdx = this.selectedIndex();
      if (selectedIdx !== null && this.isValidIndex(selectedIdx)) {
        nextIndex = selectedIdx;
      } else {
        const openedIndex = this.tabsArr.findIndex((t) => t.opened());
        nextIndex = openedIndex >= 0 ? openedIndex : 0;
      }

      this.setActive(nextIndex, false);
      this.cdr.markForCheck();
    });
  }

  activate(index: number): void {
    this.setActive(index, true);
    this.cdr.markForCheck();
  }

  activateByTab(tab: ISectionTab): void {
    const index = this.tabsArr.indexOf(tab);
    this.activate(index);
  }

  private setActive(index: number, emit: boolean): void {
    if (!this.isValidIndex(index)) return;

    this.activeIndex = index;
    this.tabsArr.forEach((t, i) => (t._active = i === index));

    if (emit) {
      this.onSelectedIndexChange.emit(index);
    }
  }

  private isValidIndex(index: number): boolean {
    return Number.isInteger(index) && index >= 0 && index < this.tabsArr.length;
  }
}

@NgModule({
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
})
export class ISectionModule {}
