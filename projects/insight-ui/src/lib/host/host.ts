import { APP_BASE_HREF, AsyncPipe, NgClass } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  ElementRef,
  inject,
  Injectable,
  input,
  output,
  signal,
  viewChild,
  viewChildren
} from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, NavigationEnd, Route, Router, RouterLink, RouterOutlet } from '@angular/router';
import { combineLatest, filter, map, Observable, shareReplay, startWith, tap } from 'rxjs';
import { IHighlightPipe } from '../highlight-pipe';

export type IRoute = Omit<Route, 'data' | 'children'> & {
  data: {
    title: string; // 👈 required
    [key: string]: any;
  };
  children?: IRoutes; // 👈 recursive
};

export type IRoutes = IRoute[];

export type IBreadcrumbItem = {
  label: string;
  url?: string;
};

export type IMenu = {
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

export type IUser = {
  employeeCode: string;
  fullName: string;
  userImagePath: string;
};

export type IHNavigationSnapshot = {
  fullUrl: string;
  basePath: string;
  params: Record<string, any>;
  query: Record<string, any>;
};

@Injectable({ providedIn: 'root' })
export class IHTitleBreadcrumbService {
  readonly titleOverride = signal<string | null>(null);
  readonly breadcrumbsOverride = signal<IBreadcrumbItem[] | null>(null);

  setTitle(title: string | null): void {
    this.titleOverride.set(title ?? null);
  }

  setBreadcrumbs(items: IBreadcrumbItem[] | null): void {
    this.breadcrumbsOverride.set(items ?? null);
  }

  clear(): void {
    this.titleOverride.set(null);
    this.breadcrumbsOverride.set(null);
  }
}

@Component({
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
})
export class IHContent {
  private readonly router = inject(Router);
  private readonly activatedRoute = inject(ActivatedRoute);

  private readonly baseHref = inject(APP_BASE_HREF);

  readonly shell = inject(IHTitleBreadcrumbService);

  sidebarVisibility = true;

  readonly onSidebarToggled = output<boolean>();

  readonly breadcrumb$: Observable<IBreadcrumbItem[]> = this.router.events.pipe(
    filter((e) => e instanceof NavigationEnd),
    startWith(null), // emit once on init
    map(() => this.buildBreadcrumb(this.activatedRoute.root)),
    shareReplay(1)
  );

  readonly pageTitle$: Observable<string | null> = this.breadcrumb$.pipe(
    map((breadcrumbs) => {
      const lastBreadcrumb = breadcrumbs[breadcrumbs.length - 1];
      return lastBreadcrumb ? lastBreadcrumb.label : null;
    }),
    shareReplay(1)
  );

  private buildBreadcrumb(route: ActivatedRoute, url = '', breadcrumbs: IBreadcrumbItem[] = []): IBreadcrumbItem[] {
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

      const data = routeConfig.data as { title?: string } | undefined;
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

  toggleSidebar(): void {
    this.sidebarVisibility = !this.sidebarVisibility;
    this.onSidebarToggled.emit(this.sidebarVisibility);
  }

  /* =========================================================
   * IMPORTANT: React Router sync when Angular changes URL
   * ========================================================= */

  onOverrideBreadcrumbClick(e: MouseEvent): void {
    // Only for normal left-click navigation.
    // Let browser handle right-click, ctrl/cmd-click, middle click, etc.
    if (e.button !== 0) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    // Angular routerLink will update the URL via pushState.
    // React Router (BrowserRouter) won't notice unless popstate is fired.
    queueMicrotask(() => {
      window.dispatchEvent(new PopStateEvent('popstate'));
    });
  }

  /* =========================================================
   * Override breadcrumb link helpers (baseHref aware)
   * ========================================================= */

  private normalizeBaseHref(): string {
    let b = (this.baseHref ?? '/').trim();

    // ensure leading slash
    if (!b.startsWith('/')) b = `/${b}`;

    // ensure trailing slash
    if (!b.endsWith('/')) b = `${b}/`;

    // collapse repeated slashes
    b = b.replace(/\/{2,}/g, '/');

    return b;
  }

  private normalizePath(url: string): string {
    let u = (url ?? '').trim();
    if (!u) return '/';

    // support only path-like urls here; if ever full origin is passed, keep it
    if (/^https?:\/\//i.test(u)) return u;

    if (!u.startsWith('/')) u = `/${u}`;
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
  overrideRouterLink(url: string): string {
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
  overrideHref(url: string): string {
    const base = this.normalizeBaseHref(); // "/-/"
    const abs = this.normalizePath(url);

    // already includes baseHref
    if (abs.startsWith(base)) return abs;

    // home
    if (abs === '/') return base;

    // join
    return `${base}${abs.slice(1)}`.replace(/\/{2,}/g, '/');
  }
}

@Component({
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
})
export class IHMenu {
  menu = input<IMenu | undefined>(undefined);
  selectedMenuId = input<number | null>(null);
  filter = input('');

  readonly clicked = output<any>();
  menus = viewChildren(IHMenu);

  // the actual clickable DOM element (only on leaf items)
  menuItemRef = viewChild<ElementRef<HTMLElement>>('menuItem');

  /** only true for the *leaf* menu that matches selectedMenuId */
  isSelected = computed(() => {
    const menuVal = this.menu();
    if (!menuVal) return false;

    const matchesId = menuVal.menuId === this.selectedMenuId();
    if (!matchesId) return false;

    const children = menuVal.child ?? [];
    const hasChildren = children.length > 0;

    // keep selection only on "leaf" items (same rule as flattenNavigableMenus)
    const isLeaf = +menuVal.menuTypeId === 3 && (!hasChildren || menuVal.visibility === 'no-child');

    return isLeaf;
  });

  constructor() {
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

  indent(level: number): number[] {
    const n = Math.max(0, Number(level) || 0);
    // return [0,1,2,...] so each item is stable and unique
    return Array.from({ length: n }, (_, i) => i);
  }

  click(): void {
    const menuVal = this.menu();
    if (!menuVal) return;
    if (menuVal.visibility !== 'no-child') {
      if (menuVal.visibility === 'expanded') {
        menuVal.visibility = 'collapsed';
      } else {
        menuVal.visibility = 'expanded';
      }
    } else {
      this.clicked.emit(menuVal);
    }
  }
}

@Component({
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
})
export class IHSidebar {
  private router = inject(Router);

  /* ---------------------------
   * INPUTS (from parent)
   * --------------------------- */

  user$ = input.required<Observable<IUser>>();
  menusInput$ = input.required<Observable<IMenu[]>>();
  visible = input(true);
  footerText = input('Insight Local');

  /* ---------------------------
   * INTERNAL STREAMS / STATE
   * --------------------------- */

  menus$!: Observable<IMenu[]>;
  queryParams: any = {};

  menuSearch: FormControl<string | null> = new FormControl<string | null>('');
  menuFilter = signal('');
  keyboardNavActive = signal(false);
  selectedIndex = signal<number | null>(null);
  selectedMenuId = signal<number | null>(null);

  private navigableMenus: IMenu[] = [];
  private originalMenus$!: Observable<IMenu[]>;

  constructor() {
    // Initialize on construction
    effect(() => {
      const menusInput = this.menusInput$();
      this.originalMenus$ = menusInput.pipe(shareReplay(1));
      this.buildMenusStream();
    });

    // Initialize query params and filter
    const searchParams = new URLSearchParams(window.location.search);
    const initialQueryParams: any = {};
    searchParams.forEach((value, key) => {
      initialQueryParams[key] = value;
    });

    this.queryParams = initialQueryParams;
    const initialFilter = (this.queryParams['menu-filter'] as string) ?? '';

    this.menuFilter.set(initialFilter);
    this.menuSearch.setValue(initialFilter, { emitEvent: false });
  }

  private buildMenusStream(): void {
    let firstEmission = true;

    const filter$ = this.menuSearch.valueChanges.pipe(
      startWith(this.menuSearch.value ?? ''),
      map((v) => (v ?? '').trim()),
      tap((term) => {
        this.menuFilter.set(term);

        if (firstEmission) {
          firstEmission = false;
          return;
        }

        this.updateUrl();
      })
    );

    this.menus$ = combineLatest([this.originalMenus$, filter$]).pipe(
      map(([menus, term]) => this.filterMenuTree(menus, term)),
      tap((filteredMenus) => this.updateNavigableMenus(filteredMenus)),
      shareReplay(1)
    );
  }

  private filterMenuTree(menus: IMenu[], rawTerm: string): IMenu[] {
    const term = (rawTerm ?? '').trim().toLowerCase();
    if (!term) return menus;

    const filtered: IMenu[] = [];
    for (const menu of menus) {
      const result = this.filterMenuBranch(menu, term);
      if (result) filtered.push(result);
    }
    return filtered;
  }

  private filterMenuBranch(menu: IMenu, term: string): IMenu | null {
    const name = (menu.menuName ?? '').toLowerCase();
    const selfMatches = name.includes(term);

    const originalChildren = menu.child ?? [];

    const filteredChildren: IMenu[] = [];
    for (const child of originalChildren) {
      const childResult = this.filterMenuBranch(child, term);
      if (childResult) filteredChildren.push(childResult);
    }

    const childMatches = filteredChildren.length > 0;

    if (!selfMatches && !childMatches) {
      return null;
    }

    const childrenToUse = selfMatches ? originalChildren : filteredChildren;

    const cloned: IMenu = {
      ...menu,
      child: childrenToUse
    };

    if (+cloned.menuTypeId === 3 && (selfMatches || childMatches)) {
      cloned.visibility = 'expanded';
    }

    return cloned;
  }

  private updateNavigableMenus(filteredMenus: IMenu[]): void {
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
      if (idx === null || idx < 0 || idx > maxIndex) idx = 0;
      this.selectedIndex.set(idx);
      const menu = this.navigableMenus[idx];
      if (menu) {
        this.selectedMenuId.set(menu.menuId);
      }
    } else {
      this.selectedIndex.set(null);
      this.selectedMenuId.set(null);
    }
  }

  private flattenNavigableMenus(menus: IMenu[]): IMenu[] {
    const result: IMenu[] = [];

    const visit = (menu: IMenu): void => {
      const children = menu.child ?? [];
      const hasChildren = children.length > 0;

      const isLeafMenu = +menu.menuTypeId === 3 && (!hasChildren || menu.visibility === 'no-child');

      if (isLeafMenu) result.push(menu);

      for (const child of children) visit(child);
    };

    for (const m of menus) visit(m);

    return result;
  }

  onSearchKeyDown(event: KeyboardEvent): void {
    if (!this.navigableMenus.length) return;

    const hasFilter = !!this.menuFilter().trim();
    if (!hasFilter) return;

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      this.ensureKeyboardNavActive(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      this.ensureKeyboardNavActive(-1);
    } else if (event.key === 'Enter') {
      if (!this.keyboardNavActive()) return;
      event.preventDefault();
      this.activateSelected();
    }
  }

  private ensureKeyboardNavActive(delta: number): void {
    if (!this.navigableMenus.length) return;

    if (!this.keyboardNavActive()) {
      this.keyboardNavActive.set(true);

      if (delta >= 0) {
        this.selectedIndex.set(0);
        const firstMenu = this.navigableMenus[0];
        if (firstMenu) {
          this.selectedMenuId.set(firstMenu.menuId);
        }
      } else {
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

  private moveSelection(delta: number): void {
    const current = this.selectedIndex();
    if (current === null) return;

    const maxIndex = this.navigableMenus.length - 1;
    let next = current + delta;

    if (next < 0) next = maxIndex;
    else if (next > maxIndex) next = 0;

    this.selectedIndex.set(next);
    const nextMenu = this.navigableMenus[next];
    if (nextMenu) {
      this.selectedMenuId.set(nextMenu.menuId);
    }
  }

  private activateSelected(): void {
    const idx = this.selectedIndex();
    if (idx === null || idx < 0 || idx >= this.navigableMenus.length) return;

    const menu = this.navigableMenus[idx];
    if (menu) {
      this.navigateToMenu(menu);
    }
  }

  // ✅ NEW: keep menu-filter query param for destination
  private menuFilterQueryParams(): Record<string, any> {
    const term = this.menuFilter().trim();
    return term ? { 'menu-filter': term } : {};
  }

  // ✅ NEW: for external apps, append menu-filter into URL (preserve existing query + hash)
  private appendMenuFilterToUrl(raw: string): string {
    const term = this.menuFilter().trim();
    if (!term) return raw;

    try {
      // absolute URL
      const u = new URL(raw);
      u.searchParams.set('menu-filter', term);
      return u.toString();
    } catch {
      // relative URL
      const origin = window.location.origin;
      const u = new URL(raw, origin);
      u.searchParams.set('menu-filter', term);

      const isAbsolute = /^https?:\/\//i.test(raw);
      return isAbsolute ? u.toString() : `${u.pathname}${u.search}${u.hash}`;
    }
  }

  private navigateToMenu(menu: IMenu): void {
    const qp = this.menuFilterQueryParams();

    if (menu.applicationCode === 'INS5' && menu.route) {
      // ✅ preserve current filter when navigating to other routes
      this.router.navigate([menu.route], {
        queryParams: qp,
        queryParamsHandling: 'merge'
      });
    } else if (menu.applicationUrl) {
      // ✅ external app: carry menu-filter
      window.location.href = this.appendMenuFilterToUrl(menu.applicationUrl);
    }
  }

  updateUrl(): void {
    const queryParams = { ...this.queryParams };
    const currentFilter = this.menuFilter().trim();

    if (currentFilter) queryParams['menu-filter'] = currentFilter;
    else delete queryParams['menu-filter'];

    this.router.navigate([], {
      queryParams,
      queryParamsHandling: 'replace'
    });

    this.queryParams = queryParams;
  }
}
