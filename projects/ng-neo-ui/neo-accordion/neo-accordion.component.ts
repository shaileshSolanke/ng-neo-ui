import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  contentChildren,
  effect,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';
import { NeoAccordionItemComponent } from './components/neo-accordion-item.component';

/**
 * Accordion component. Holds neo-accordion-item children and keeps only one
 * item open at a time unless `multiple` is true.
 */
@Component({
  selector: 'neo-accordion',
  standalone: true,
  templateUrl: './neo-accordion.component.html',
  styleUrl: './neo-accordion.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'accordion' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoAccordionComponent),
    },
  ],
  host: {
    class: 'neo-flex neo-flex-column neo-gap-4 neo-text',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoAccordionComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** When true, more than one item can be open at the same time. */
  readonly multiple = input(false, { transform: booleanAttribute });
  /** Font size of the accordion and its items. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the accordion, passed to its items. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));

  private readonly items = contentChildren(NeoAccordionItemComponent);

  constructor() {
    let previousOpen: NeoAccordionItemComponent | null = null;

    // Close older open items when only one item may be open.
    effect(
      () => {
        const open = this.items().filter((item) => item.expanded());
        if (!this.multiple() && open.length > 1) {
          // Keep the item that was closed before and is open now.
          const newlyOpened =
            open.find((item) => item !== previousOpen) ?? open[open.length - 1];
          for (const item of open) {
            if (item !== newlyOpened) {
              item.expanded.set(false);
            }
          }
          previousOpen = newlyOpened;
          return;
        }

        previousOpen = open[0] ?? null;
      },
      { allowSignalWrites: true },
    );

    // Pass the accordion size to each item.
    effect(
      () => {
        const size = this.resolvedSize();
        for (const item of this.items()) {
          item.accordionSize.set(size);
        }
      },
      { allowSignalWrites: true },
    );
  }
}
