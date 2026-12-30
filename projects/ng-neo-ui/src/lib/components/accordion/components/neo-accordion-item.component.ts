import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  model,
  signal,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoSize } from '../../neo.types';
import { NeoAccordionContentComponent } from './neo-accordion-content.component';

let accordionItemCount = 0;

@Component({
  selector: 'neo-accordion-item',
  standalone: true,
  templateUrl: './neo-accordion-item.component.html',
  styleUrl: './neo-accordion-item.component.scss',
  imports: [NeoAccordionContentComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'accordionItem' }],
  host: {
    class: 'neo-block neo-text',
    '[class.neo-accordion-item-open]': 'expanded()',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoAccordionItemComponent {
  /** Text shown in the item header. */
  readonly label = input<string>('');
  /** When true, the item content is shown. Bind with `[(expanded)]`. */
  readonly expanded = model(false);
  /** Font size of the item. Defaults to the parent accordion size. */
  readonly size = input<NeoSize | null>(null);

  /** Size passed from the parent accordion. */
  readonly accordionSize = signal<NeoSize>('md');

  protected readonly resolvedSize = computed(
    () => this.size() ?? this.accordionSize(),
  );

  protected readonly triggerId = `neo-accordion-trigger-${++accordionItemCount}`;
  protected readonly panelId = `neo-accordion-panel-${accordionItemCount}`;

  protected toggle(): void {
    this.expanded.update((value) => !value);
  }
}
