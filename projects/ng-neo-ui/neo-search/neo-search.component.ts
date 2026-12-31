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
  forwardRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import { NeoInputBaseDirective } from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';
import { NeoMaskComponent } from 'ng-neo-ui/shared';
import { NeoSearchDropdownComponent } from './components/neo-search-dropdown.component';
import { NeoSearchEmptyComponent } from './components/neo-search-empty.component';
import { NeoSearchPlaceholderRollComponent } from './components/neo-search-placeholder-roll.component';
import { NeoSearchPlaceholderComponent } from './components/neo-search-placeholder.component';
import { NeoSearchSkeletonComponent } from './components/neo-search-skeleton.component';
import { NeoSearchSuggestionComponent } from './components/neo-search-suggestion.component';

// Time in milliseconds between two placeholder roll words.
const ROLL_INTERVAL_MS = 3500;
// Debounce time in milliseconds before a search value is emitted.
const SEARCH_DEBOUNCE_MS = 300;
// Duration of the dropdown close animation in milliseconds.
const PANEL_CLOSE_MS = 300;
// CSS highlight name for matched suggestion text.
const HIGHLIGHT_NAME = 'neo-search-match';

/** What the search dropdown shows: suggestions, skeleton, empty state or nothing. */
type SearchPanelKind = 'suggestions' | 'skeleton' | 'empty' | 'none';

/** Range object from the CSS Custom Highlight API. */
interface HighlightRange {
  toString?(): string;
}

/** Part of the CSS Custom Highlight API that the search uses. */
interface HighlightRegistryLike {
  delete(name: string): void;
  set(name: string, highlight: unknown): void;
}

/** Ranges of all search instances, combined under one highlight name. */
const highlightRanges = new Map<number, HighlightRange[]>();
let nextHighlightId = 0;

/** Sends all stored ranges to the CSS Custom Highlight API. */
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

/** Finds all text ranges in `root` that match `term`, ignoring case. */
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

/** Template context of a search suggestion template. */
export interface NeoSearchSuggestionContext {
  /** The suggestion item. */
  $implicit: unknown;
  /** Position of the item in the list. */
  index: number;
}

/**
 * Search input component. Extends the input with a custom placeholder,
 * a suggestions dropdown, loading skeleton, empty state and page mask.
 */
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
  hostDirectives: [
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'search' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoSearchComponent),
    },
  ],
  host: {
    '[class.neo-search-open]': 'panelOpen()',
    '[class.neo-component]': 'true',
    '[class.neo-inline-flex]': 'true',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoSearchComponent
  extends NeoInputBaseDirective
  implements AfterViewChecked, NeoSizeProvider
{
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Autocomplete hint for the browser. Off by default. */
  override readonly autocomplete = input<string>('off');
  /** Font size of the search input. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the search, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
  /** Label text shown in front of the custom placeholder. */
  readonly searchLabel = input<string>('');
  /** Suggestion items shown in the dropdown. */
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

  /** True when the search has at least one roll item. */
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
  /** Content kind shown before the dropdown started to close. */
  private readonly lastKind = signal<SearchPanelKind>('none');
  /** Suggestion items shown before the dropdown started to close. */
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

  /** True when the custom placeholder markup replaces the native placeholder. */
  protected readonly customPlaceholder = computed(
    () => this.searchLabel() !== '' || this.hasRoll(),
  );

  /** Index of the roll item shown in the custom placeholder. */
  protected readonly rollIndex = signal(0);

  /** Last emitted search value. Used to highlight matches. */
  private readonly highlightTerm = signal('');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  /** Id of this search in the shared highlight range map. */
  private readonly highlightId = nextHighlightId++;
  /** Last value used to build highlights, to skip equal work. */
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

  /** Updates the suggestion highlights after each view check. */
  ngAfterViewChecked(): void {
    this.updateHighlights();
  }

  /** Restarts search and highlight work when the user types. */
  protected onInput(): void {
    const value = this.inputElement().nativeElement.value;
    this.dismissed.set(value === '');
    this.blink();
    this.scheduleSearch();
  }

  /** Dismisses the dropdown and blurs the input after a mask click. */
  protected onMaskClick(): void {
    this.dismissed.set(true);
    this.inputElement().nativeElement.blur();
  }

  /** Emits the clicked suggestion and closes the dropdown. */
  protected selectSuggestion(item: unknown): void {
    this.highlightTerm.set('');
    this.dismissed.set(true);
    this.suggestionSelect.emit(item);
  }

  /** Restarts the press blink animation on the input. */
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

  /** Debounces the search and emits a value only when it is valid. */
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

  /** Marks matched text in the suggestions with a CSS highlight. */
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

  /** Stops the pending debounced search timer. */
  private stopSearch(): void {
    if (this.searchTimer !== undefined) {
      clearTimeout(this.searchTimer);
      this.searchTimer = undefined;
    }
  }

  /** Stops the dropdown close timer. */
  private stopClose(): void {
    if (this.closeTimer !== undefined) {
      clearTimeout(this.closeTimer);
      this.closeTimer = undefined;
    }
  }

  /** True when the user asks for less motion. */
  private prefersReducedMotion(): boolean {
    return (
      globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches ??
      false
    );
  }

  /** Starts the placeholder roll timer when there are at least two items. */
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

  /** Stops the placeholder roll timer. */
  private stopRoll(): void {
    if (this.rollTimer !== undefined) {
      clearInterval(this.rollTimer);
      this.rollTimer = undefined;
    }
  }
}
