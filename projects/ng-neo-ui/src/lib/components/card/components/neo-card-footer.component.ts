import { Component, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoSize } from '../../neo.types';

/** Footer wrapper for neo-card. Holds the projected footer actions. */
@Component({
  selector: 'neo-card-footer',
  standalone: true,
  templateUrl: './neo-card-footer.component.html',
  styleUrl: './neo-card-footer.component.scss',
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'cardFooter' }],
  host: {
    class: 'neo-card-footer',
    '[attr.data-size]': 'size()',
  },
})
export class NeoCardFooterComponent {
  /** Font size of the card footer. */
  readonly size = input<NeoSize>('md');
}
