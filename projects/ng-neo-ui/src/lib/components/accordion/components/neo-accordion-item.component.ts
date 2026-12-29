import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';

let accordionItemCount = 0;

@Component({
  selector: 'neo-accordion-item',
  standalone: true,
  templateUrl: './neo-accordion-item.component.html',
  styleUrl: './neo-accordion-item.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'accordionItem' }],
  host: {
    class: 'neo-block neo-text',
    '[class.neo-accordion-item-open]': 'expanded()',
  },
})
export class NeoAccordionItemComponent {
  /** Text shown in the item header. */
  readonly label = input<string>('');
  /** When true, the item content is shown. Bind with `[(expanded)]`. */
  readonly expanded = model(false);

  protected readonly triggerId = `neo-accordion-trigger-${++accordionItemCount}`;
  protected readonly panelId = `neo-accordion-panel-${accordionItemCount}`;

  protected toggle(): void {
    this.expanded.update((value) => !value);
  }
}
