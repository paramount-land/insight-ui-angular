import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  computed,
  effect,
  inject,
  input,
  NgModule,
  output,
  signal,
  TemplateRef,
  viewChild,
} from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { IButton } from '../button/button';

type ICodeHighlighter = 'auto' | 'hljs' | 'none';

function coerceBool(v: any): boolean {
  return v !== null && v !== undefined && `${v}` !== 'false';
}

function escapeHtml(s: string): string {
  return (s ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function getExtFromPath(path: string): string {
  const clean = ((path ?? '') || '').split('?')[0]?.split('#')[0] ?? '';
  const file = clean.split('/').pop() ?? '';
  const idx = file.lastIndexOf('.');
  return idx >= 0 ? file.slice(idx + 1).toLowerCase() : '';
}

function languageFromExt(ext: string): string {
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

function parseHeight(v: any): number | null {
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

function isAbsoluteUrl(path: string): boolean {
  return /^https?:\/\//i.test(path) || /^\/\//.test(path);
}

function resolveFileUrl(file: string): string {
  const f = (file ?? '').trim();
  if (!f) {
    return f;
  }

  if (isAbsoluteUrl(f) || f.startsWith('/')) {
    return f;
  }

  const base = (import.meta as any).url as string;
  return new URL(f.replace(/^\.\//, ''), base).toString();
}

function normalizeHljsLanguage(lang: string): string {
  if (lang === 'html') {
    return 'xml';
  }
  return lang;
}

@Component({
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
})
export class ICodeViewer {
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly http = inject(HttpClient);

  private readonly projectedTpl = viewChild.required<TemplateRef<unknown>>('projected');

  // ===== Inputs =====
  readonly language = input<string | null | undefined>(null);
  readonly file = input<string | null | undefined>('');
  readonly code = input<string | null | undefined>('');

  readonly wrap = input(false, { transform: coerceBool });
  readonly compact = input(false, { transform: coerceBool });
  readonly lineNumbers = input(false, { transform: coerceBool });

  /** overlay controls */
  readonly overlay = input(true, { transform: coerceBool });
  readonly showFileType = input(true, { transform: coerceBool });
  readonly copy = input(true, { transform: coerceBool });

  readonly scroll = input(false, { transform: coerceBool });
  readonly height = input<any>('wrap');
  readonly highlighter = input<ICodeHighlighter>('auto');

  // ✅ standardize to on*
  readonly onFileLoaded = output<{ file: string; language: string }>();

  // ===== Internal State =====
  private readonly _internalCode = signal('');
  private readonly _fileLanguage = signal('text');
  protected readonly loading = signal(false);
  protected readonly error = signal('');
  protected readonly renderedHtml = signal('');
  protected readonly copied = signal(false);
  protected readonly lineNumberList = signal<number[]>([]);

  private requestSeq = 0;
  private hljsPromise: Promise<any> | null = null;
  private hljs: any | null = null;

  // ===== Computed Signals =====
  protected readonly heightPx = computed(() => parseHeight(this.height()));

  protected readonly scrollEffective = computed(() => {
    const h = this.heightPx();
    return this.scroll() || h !== null;
  });

  protected readonly showOverlay = computed(() =>
    this.overlay() && (this.showFileType() || this.copy())
  );

  protected readonly effectiveLanguage = computed(() => {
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
  });

  protected readonly fileTypeLabel = computed(() => {
    const l = (this.effectiveLanguage() || 'text').toUpperCase();
    return l === 'TEXT' ? 'CODE' : l;
  });

  // ===== Constructor with Effects =====
  constructor() {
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
      } else {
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
  private recompute(): void {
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
    } else {
      this.lineNumberList.set([]);
    }

    this.renderedHtml.set(this.renderToHtmlSync(codeToRender, this.effectiveLanguage()));
    this.cdr.markForCheck();

    this.maybeHighlightAsync();
  }

  private countLines(text: string): number {
    if (!text) {
      return 1;
    }
    return text.split('\n').length;
  }

  private readProjectedContent(): string {
    const tpl = this.projectedTpl();
    if (!tpl) return '';

    const host = document.createElement('div');
    const view = tpl.createEmbeddedView({});
    view.detectChanges();

    view.rootNodes.forEach((n: any) => {
      if (typeof n === 'string') {
        host.append(n);
      } else if (n?.textContent) {
        host.append(n.textContent);
      }
    });

    view.destroy();
    return host.textContent?.trim() ?? '';
  }

  private shouldUseHljs(): boolean {
    const h = this.highlighter();
    return h === 'hljs' || h === 'auto';
  }

  private renderToHtmlSync(raw: string, language: string): string {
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

  private async maybeHighlightAsync(): Promise<void> {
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

  private highlightWithHljs(text: string, language: string): string {
    try {
      const hljs = this.hljs;
      const lang = normalizeHljsLanguage(language);

      if (lang && hljs.getLanguage?.(lang)) {
        return hljs.highlight(text, { language: lang }).value;
      }
      return hljs.highlightAuto(text).value;
    } catch {
      return escapeHtml(text);
    }
  }

  private async loadHljsIfNeeded(): Promise<void> {
    if (this.hljs) {
      return;
    }

    const w = globalThis as any;
    if (w?.hljs?.highlight && w?.hljs?.highlightAuto) {
      this.hljs = w.hljs;
      return;
    }

    if (!this.hljsPromise) {
      this.hljsPromise = import('highlight.js').then((m: any) => m.default ?? m).catch(() => null);
    }

    const loaded = await this.hljsPromise;
    if (loaded?.highlight && loaded?.highlightAuto) {
      this.hljs = loaded;
    }
  }

  private async loadFile(path: string): Promise<void> {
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
    } catch {
      if (seq !== this.requestSeq) {
        return;
      }

      this.loading.set(false);
      this.error.set(`Failed to load: ${path}`);
      this.recompute();
    }
  }

  async onCopy(): Promise<void> {
    const text = this._internalCode() ?? '';
    if (!text || this.loading()) {
      return;
    }

    const done = (): void => {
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
    } catch {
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
    } catch {
      // ignore
    }
  }
}

@NgModule({
  imports: [ICodeViewer],
  exports: [ICodeViewer],
})
export class ICodeViewerModule {}
