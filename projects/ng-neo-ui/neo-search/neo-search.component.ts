import { NgTemplateOutlet } from '@angular/common';
import {
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  computed,
  contentChild,
  contentChildren,
  effect,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from 'ng-neo-ui/core';
import { NeoInputBaseDirective } from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';
import { NeoMaskComponent } from 'ng-neo-ui/shared';
import { NeoSearchDropdownComponent } from './components/neo-search-dropdown.component';
import { NeoSearchEmptyComponent } from './components/neo-search-empty.component';
import { NeoSearchPlaceholderRollComponent } from './components/neo-search-placeholder-roll.component';
import { NeoSearchPlaceholderComponent } from './components/neo-search-placeholder.component';
import { NeoSearchSkeletonComponent } from './components/neo-search-skeleton.component';
import { NeoSearchSuggestionComponent } from './components/neo-search-suggestion.component';

const ROLL_INTERVAL_MS = 3500;
const SEARCH_DEBOUNCE_MS = 300;
const PANEL_CLOSE_MS = 300;
const HIGHLIGHT_NAME = 'neo-search-match';

type SearchPanelKind = 'suggestions' | 'skeleton' | 'empty' | 'none';

interface HighlightRange {
  toString?(): string;
}

interface HighlightRegistryLike {
  delete(name: string): void;
  set(name: string, highlight: unknown): void;
}

/** Ranges of all search instances, combined under one highlight name. */
const highlightRanges = new Map<number, HighlightRange[]>();
let nextHighlightId = 0;

function syncHighlights(): void {
  const css = (
    globalThis as unknown as { CSS?: { highlights?: HighlightRegistryLike } }
  ).CSS;
  const HighlightCtor = (
    globalThis as unknown as {
      Highlight?: new (...ranges: HighlightRange[]) => unknown;
    }
  ).Highlight;

  if (!css?.highlights || !HighlightCtor) {
    return;
  }

  const ranges = [...highlightRanges.values()].flat();

  if (ranges.length === 0) {
    css.highlights.delete(HIGHLIGHT_NAME);
  } else {
    css.highlights.set(HIGHLIGHT_NAME, new HighlightCtor(...ranges));
  }
}

function textRanges(root: Node, term: string): HighlightRange[] {
  const ranges: HighlightRange[] = [];
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const needle = term.toLowerCase();
  let node = walker.nextNode();

  while (node) {
    const text = node.textContent ?? '';
    const lower = text.toLowerCase();
    let index = lower.indexOf(needle);

    while (index !== -1) {
      const range = document.createRange();
      range.setStart(node, index);
      range.setEnd(node, index + term.length);
      ranges.push(range);
      index = lower.indexOf(needle, index + term.length);
    }

    node = walker.nextNode();
  }

  return ranges;
}

export interface NeoSearchSuggestionContext {
  $implicit: unknown;
  index: number;
}

@Component({
  selector: 'neo-search',
  standalone: true,
  imports: [
    NeoComponentDirective,
    NeoMaskComponent,
    NgTemplateOutlet,
    NeoSearchSuggestionComponent,
    NeoSearchEmptyComponent,
    NeoSearchSkeletonComponent,
    NeoSearchPlaceholderComponent,
    NeoSearchPlaceholderRollComponent,
    NeoSearchDropdownComponent,
  ],
  templateUrl: './neo-search.component.html',
  styleUrl: './neo-search.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NEO_COMPONENT, useValue: 'search' }],
  host: {
    '[class.neo-search-open]': 'panelOpen()',
    '[class.neo-component]': 'true',
    '[class.neo-inline-flex]': 'true',
    '[attr.data-size]': 'size()',
  },
})
export class NeoSearchComponent
  extends NeoInputBaseDirective
  implements AfterViewChecked
{
  override readonly autocomplete = input<string>('off');
  readonly size = input<NeoSize>('md');
  readonly searchLabel = input<string>('');
  readonly suggestions = input<readonly unknown[]>([]);
  /** Shows the skeleton template while the first results load. */
  readonly loading = input<boolean>(false);

  /** Projected suggestion component. Its template gets `$implicit` (item) and `index`. */
  private readonly suggestionComponent = contentChild(NeoSearchSuggestionComponent);
  /** Projected empty state component, shown when a valid search has no results. */
  private readonly emptyComponent = contentChild(NeoSearchEmptyComponent);
  /** Projected skeleton component, shown while the first results load. */
  private readonly skeletonComponent = contentChild(NeoSearchSkeletonComponent);

  /** Projected suggestion template. Context: `$implicit` (item), `index`. */
  protected readonly suggestionTemplate = computed(
    () => this.suggestionComponent()?.template(),
  );
  /** Projected empty state template. */
  protected readonly emptyTemplate = computed(
    () => this.emptyComponent()?.template(),
  );
  /** Projected skeleton template. */
  protected readonly skeletonTemplate = computed(
    () => this.skeletonComponent()?.template(),
  );

  /** Emits the value after 300ms when it is longer than 3 chars and has no space. Otherwise emits ''. */
  readonly searchChange = output<string>();
  /** Emits the clicked suggestion. */
  readonly suggestionSelect = output<unknown>();

  /** Projected roll items. Each one holds one template. */
  protected readonly rollItems = contentChildren(
    NeoSearchPlaceholderRollComponent,
  );

  protected readonly hasRoll = computed(() => this.rollItems().length > 0);

  /** True after a mask click, until the user types again. */
  private readonly dismissed = signal(false);

  /** What the dropdown shows now. `none` means it should close. */
  private readonly panelKind = computed<SearchPanelKind>(() => {
    if (this.dismissed()) {
      return 'none';
    }

    const hasSuggestions = this.suggestions().length > 0;

    if (this.loading() && !hasSuggestions) {
      return this.skeletonTemplate() ? 'skeleton' : 'none';
    }

    if (hasSuggestions) {
      return this.suggestionTemplate() ? 'suggestions' : 'none';
    }

    if (this.highlightTerm() !== '' && this.emptyTemplate()) {
      return 'empty';
    }

    return 'none';
  });

  /** Last content shown. Kept during the closing animation. */
  private readonly lastKind = signal<SearchPanelKind>('none');
  private readonly lastItems = signal<readonly unknown[]>([]);

  /** True while the dropdown plays its closing animation. */
  protected readonly closing = signal(false);

  /** The dropdown stays open while it has content or is closing. */
  protected readonly panelOpen = computed(
    () => this.panelKind() !== 'none' || this.closing(),
  );

  /** Content kind rendered in the dropdown. Stays on the last one while closing. */
  protected readonly displayKind = computed<SearchPanelKind>(() => {
    const kind = this.panelKind();
    return kind !== 'none' ? kind : this.lastKind();
  });

  /** Suggestion items rendered in the dropdown. Stays on the last list while closing. */
  protected readonly displayItems = computed(() =>
    this.panelKind() === 'suggestions' ? this.suggestions() : this.lastItems(),
  );

  protected readonly customPlaceholder = computed(
    () => this.searchLabel() !== '' || this.hasRoll(),
  );

  protected readonly rollIndex = signal(0);

  /** Last emitted search value. Used to highlight matches. */
  private readonly highlightTerm = signal('');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly highlightId = nextHighlightId++;
  private highlightKey = '';

  private readonly inputElement =
    viewChild.required<ElementRef<HTMLInputElement>>('input');
  private rollTimer?: ReturnType<typeof setInterval>;
  private searchTimer?: ReturnType<typeof setTimeout>;
  private closeTimer?: ReturnType<typeof setTimeout>;

  constructor() {
    super();
    inject(DestroyRef).onDestroy(() => {
      this.stopRoll();
      this.stopSearch();
      this.stopClose();
      highlightRanges.delete(this.highlightId);
      syncHighlights();
    });
    // Keep one dropdown element open while content changes. Play the closing
    // animation only when the dropdown goes from open to closed.
    effect(
      () => {
        const kind = this.panelKind();

        if (kind !== 'none') {
          this.stopClose();
          this.closing.set(false);
          this.lastKind.set(kind);
          if (kind === 'suggestions') {
            this.lastItems.set(this.suggestions());
          }
          return;
        }

        if (this.lastKind() === 'none' || this.closing()) {
          return;
        }

        this.closing.set(true);
        this.closeTimer = setTimeout(
          () => {
            this.closeTimer = undefined;
            this.closing.set(false);
            this.lastKind.set('none');
            this.lastItems.set([]);
          },
          this.prefersReducedMotion() ? 0 : PANEL_CLOSE_MS,
        );
      },
      { allowSignalWrites: true },
    );
    // Restart the roll when the number of templates changes.
    effect(
      () => {
        const count = this.rollItems().length;
        this.startRoll(count);
      },
      { allowSignalWrites: true },
    );
  }

  ngAfterViewChecked(): void {
    this.updateHighlights();
  }

  protected onInput(): void {
    const value = this.inputElement().nativeElement.value;
    this.dismissed.set(value === '');
    this.blink();
    this.scheduleSearch();
  }

  protected onMaskClick(): void {
    this.dismissed.set(true);
    this.inputElement().nativeElement.blur();
  }

  protected selectSuggestion(item: unknown): void {
    this.highlightTerm.set('');
    this.dismissed.set(true);
    this.suggestionSelect.emit(item);
  }

  private blink(): void {
    const input = this.inputElement().nativeElement;

    if (input.disabled) {
      return;
    }

    input.classList.remove('neo-input-blink');
    // Force a reflow so the animation starts again on each input.
    void input.offsetWidth;
    input.classList.add('neo-input-blink');
  }

  private scheduleSearch(): void {
    this.stopSearch();
    this.searchTimer = setTimeout(() => {
      this.searchTimer = undefined;
      const value = this.inputElement().nativeElement.value;
      const valid = value.length >= 3 && !/\s/.test(value);
      this.highlightTerm.set(valid ? value : '');
      this.searchChange.emit(valid ? value : '');
    }, SEARCH_DEBOUNCE_MS);
  }

  private updateHighlights(): void {
    const term = this.highlightTerm();
    const element = this.host.nativeElement;
    const input = this.inputElement().nativeElement;
    const buttons = Array.from(
      element.querySelectorAll('.neo-search-suggestion'),
    );
    const key = [
      term,
      input.value,
      ...buttons.map((button) => button.textContent ?? ''),
    ].join('\u0001');

    if (key === this.highlightKey) {
      return;
    }

    this.highlightKey = key;

    // Highlight only the suggestions. The input does not show highlight.
    const ranges = term
      ? buttons.flatMap((button) => textRanges(button, term))
      : [];

    if (ranges.length > 0) {
      highlightRanges.set(this.highlightId, ranges);
    } else {
      highlightRanges.delete(this.highlightId);
    }

    syncHighlights();
  }

  private stopSearch(): void {
    if (this.searchTimer !== undefined) {
      clearTimeout(this.searchTimer);
      this.searchTimer = undefined;
    }
  }

  private stopClose(): void {
    if (this.closeTimer !== undefined) {
      clearTimeout(this.closeTimer);
      this.closeTimer = undefined;
    }
  }

  private prefersReducedMotion(): boolean {
    return (
      globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ??
      false
    );
  }

  private startRoll(count: number): void {
    this.stopRoll();
    this.rollIndex.set(0);

    if (count < 2) {
      return;
    }

    this.rollTimer = setInterval(() => {
      this.rollIndex.update((index) => (index + 1) % count);
    }, ROLL_INTERVAL_MS);
  }

  private stopRoll(): void {
    if (this.rollTimer !== undefined) {
      clearInterval(this.rollTimer);
      this.rollTimer = undefined;
    }
  }
}
