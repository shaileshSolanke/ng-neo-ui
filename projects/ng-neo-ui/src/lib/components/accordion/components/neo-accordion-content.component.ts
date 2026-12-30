import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoSize } from '../../neo.types';

/** Content wrapper for neo-accordion-item. Holds the projected item content. */
@Component({
  selector: 'neo-accordion-content',
  standalone: true,
  templateUrl: './neo-accordion-content.component.html',
  styleUrl: './neo-accordion-content.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'accordionContent' }],
  host: {
    class: 'neo-accordion-content neo-font-normal',
    '[attr.data-size]': 'size()',
  },
})
export class NeoAccordionContentComponent {
  /** Font size of the accordion content. */
  readonly size = input<NeoSize>('md');
}
