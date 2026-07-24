
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { IButton } from '../button/button';

export type IPaginatorState = {
  pageIndex: number;
  pageSize: number;
};

type IPaginatorItem =
  | { type: 'page'; pageIndex: number; label: string; active: boolean }
  | { type: 'ellipsis'; key: string };

@Component({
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
})
export class IPaginator {
  readonly length = input<number>(0);
  readonly pageIndex = input<number>(0); // 0-based
  readonly pageSize = input<number>(10);
  readonly pageSizeOptions = input<number[]>([10, 50, 100]);


  readonly onPageChange = output<IPaginatorState>();

  private readonly _maxVisiblePages = 6;

  protected readonly pageCount = computed(() =>
    Math.max(1, Math.ceil(this.length() / this.pageSize()))
  );

  protected readonly pageItems = computed(() => {
    const total = this.pageCount();
    const current = this.pageIndex() + 1;
    const last = total;

    if (total <= this._maxVisiblePages) {
      return this._range(1, last).map((p) => this._pageItem(p, current));
    }

    if (current <= 4) {
      const items: IPaginatorItem[] = [
        ...this._range(1, 5).map((p) => this._pageItem(p, current)),
        { type: 'ellipsis', key: 'e-end' },
        this._pageItem(last, current),
      ];
      return items;
    }

    if (current >= last - 3) {
      const start = last - 4;
      const items: IPaginatorItem[] = [
        this._pageItem(1, current),
        { type: 'ellipsis', key: 'e-start' },
        ...this._range(start, last).map((p) => this._pageItem(p, current)),
      ];
      return items;
    }

    const midStart = current - 2;
    const midEnd = current + 1;

    const items: IPaginatorItem[] = [
      this._pageItem(1, current),
      { type: 'ellipsis', key: 'e-start' },
      ...this._range(midStart, midEnd).map((p) => this._pageItem(p, current)),
      { type: 'ellipsis', key: 'e-end' },
      this._pageItem(last, current),
    ];
    return items;
  });

  trackItem(item: IPaginatorItem): string {
    if (item.type === 'ellipsis') {
      return item.key;
    }
    return `p-${item.pageIndex}`;
  }

  private _pageItem(pageNumber1Based: number, current1Based: number): IPaginatorItem {
    const idx = pageNumber1Based - 1;
    return {
      type: 'page',
      pageIndex: idx,
      label: String(pageNumber1Based),
      active: pageNumber1Based === current1Based,
    };
  }

  private _range(from: number, to: number): number[] {
    const out: number[] = [];
    for (let i = from; i <= to; i++) out.push(i);
    return out;
  }

  private emit(pageIndex: number, pageSize: number): void {
    // clamp, just in case
    const maxIndex = this.pageCount() - 1;
    let clampedIndex = pageIndex;
    if (clampedIndex < 0) clampedIndex = 0;
    if (clampedIndex > maxIndex) clampedIndex = maxIndex;

    this.onPageChange.emit({
      pageIndex: clampedIndex,
      pageSize: pageSize,
    });
  }

  goToPage(pageIndex: number): void {
    const maxIndex = this.pageCount() - 1;
    const next = Math.max(0, Math.min(maxIndex, pageIndex));

    if (next === this.pageIndex()) {
      return;
    }

    this.emit(next, this.pageSize());
  }

  changePageSize(value: number): void {
    const newSize = Number(value);
    if (!Number.isFinite(newSize) || newSize <= 0) {
      return;
    }

    const oldSize = this.pageSize();

    const firstItemIndex = this.pageIndex() * oldSize;

    const newPageIndex = Math.floor(firstItemIndex / newSize);

    this.emit(newPageIndex, newSize);
  }
}
