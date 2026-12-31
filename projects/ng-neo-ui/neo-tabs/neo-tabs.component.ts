import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  contentChildren,
  effect,
  forwardRef,
  inject,
  input,
  model,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type {
  NeoFullRadius,
  NeoRadius,
  NeoSize,
  NeoSizeProvider,
} from 'ng-neo-ui/core';
import { NeoTabBodyComponent } from './components/neo-tab-body.component';
import { NeoTabListComponent } from './components/neo-tab-list.component';
import { NeoTabComponent } from './components/neo-tab.component';

/** Counter that gives each tabs group unique tab and panel ids. */
let tabsGroupCount = 0;

/**
 * Tabs component. Shows a list of tab buttons and the body of the active
 * neo-tab child. Supports horizontal and vertical layouts and keyboard navigation.
 */
@Component({
  selector: 'neo-tabs',
  standalone: true,
  imports: [NeoTabBodyComponent, NeoTabListComponent],
  templateUrl: './neo-tabs.component.html',
  styleUrl: './neo-tabs.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  host: {
    class: 'neo-flex neo-flex-column neo-gap-4 neo-text',
    '[class.neo-tabs-vertical]': "orientation() === 'vertical'",
    '[attr.data-size]': 'resolvedSize()',
  },
  providers: [
    { provide: NEO_COMPONENT, useValue: 'tabs' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoTabsComponent),
    },
  ],
})
export class NeoTabsComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Index of the active tab. Bind with `[(active)]` to update it. */
  readonly active = model(0);
  /** Direction of the tab list. `vertical` puts the tabs beside the panel. */
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  /** Font size of the tabs, its list and its body. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the tabs, passed to the list, body and tab buttons. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
  /** Corner radius of the tab buttons. */
  readonly tabRadius = input<NeoFullRadius>('md');
  /** Corner radius of the tab body card. */
  readonly tabBodyRadius = input<NeoRadius>('md');

  /** Tab children in template order. */
  protected readonly tabs = contentChildren(NeoTabComponent);

  constructor() {
    // Pass the tabs size to each tab.
    effect(
      () => {
        const size = this.resolvedSize();
        for (const tab of this.tabs()) {
          tab.tabsSize.set(size);
        }
      },
      { allowSignalWrites: true },
    );
  }

  /** Active tab index, clamped to the tab count. -1 when there are no tabs. */
  readonly activeIndex = computed(() => {
    const count = this.tabs().length;
    if (count === 0) {
      return -1;
    }

    return Math.min(Math.max(this.active(), 0), count - 1);
  });

  /** Prefix for the tab and panel ids of this tabs group. */
  private readonly groupId = `neo-tabs-${++tabsGroupCount}`;
  private readonly host = inject(ElementRef<HTMLElement>);

  /** Tab and panel id pair for each tab. */
  protected readonly tabIds = computed(() =>
    this.tabs().map((_, index) => ({
      tab: `${this.groupId}-tab-${index}`,
      panel: `${this.groupId}-panel-${index}`,
    })),
  );

  /** Selects the tab at this index unless it is missing or disabled. */
  protected select(index: number): void {
    const tab = this.tabs()[index];
    if (!tab || tab.disabled()) {
      return;
    }

    this.active.set(index);
  }

  /** Moves focus and selection with the arrow, Home and End keys. */
  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    let next: number | null = null;

    const vertical = this.orientation() === 'vertical';
    if (event.key === (vertical ? 'ArrowDown' : 'ArrowRight')) {
      next = this.findEnabled(index + 1, 1);
    } else if (event.key === (vertical ? 'ArrowUp' : 'ArrowLeft')) {
      next = this.findEnabled(index - 1, -1);
    } else if (event.key === 'Home') {
      next = this.findEnabled(0, 1);
    } else if (event.key === 'End') {
      next = this.findEnabled(this.tabs().length - 1, -1);
    }

    if (next === null) {
      return;
    }

    event.preventDefault();
    this.select(next);
    (this.host.nativeElement as HTMLElement)
      .querySelectorAll<HTMLButtonElement>('[role="tab"]')
      [next]?.focus();
  }

  /** Finds the next enabled tab from `start`, moving with `step` and wrapping. */
  private findEnabled(start: number, step: 1 | -1): number | null {
    const tabs = this.tabs();
    const count = tabs.length;
    if (count === 0) {
      return null;
    }

    let index = start;
    for (let moved = 0; moved < count; moved += 1) {
      index = ((index % count) + count) % count;
      if (!tabs[index].disabled()) {
        return index;
      }
      index += step;
    }

    return null;
  }
}
