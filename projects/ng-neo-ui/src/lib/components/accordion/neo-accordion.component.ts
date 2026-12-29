import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  contentChildren,
  effect,
  input,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import { NeoAccordionItemComponent } from './components/neo-accordion-item.component';

@Component({
  selector: 'neo-accordion',
  standalone: true,
  templateUrl: './neo-accordion.component.html',
  styleUrl: './neo-accordion.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'accordion' }],
  host: {
    class: 'neo-flex neo-flex-column neo-gap-4 neo-text',
  },
})
export class NeoAccordionComponent {
  /** When true, more than one item can be open at the same time. */
  readonly multiple = input(false, { transform: booleanAttribute });

  private readonly items = contentChildren(NeoAccordionItemComponent);

  constructor() {
    let previousOpen: NeoAccordionItemComponent | null = null;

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
  }
}
