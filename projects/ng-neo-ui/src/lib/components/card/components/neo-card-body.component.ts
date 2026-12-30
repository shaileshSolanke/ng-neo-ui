import { Component, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoSize } from '../../neo.types';

/** Body wrapper for neo-card. Holds the projected card content. */
@Component({
  selector: 'neo-card-body',
  standalone: true,
  template: '<ng-content></ng-content>',
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'cardBody' }],
  host: {
    class: 'neo-card-body neo-font-normal',
    '[attr.data-size]': 'size()',
  },
})
export class NeoCardBodyComponent {
  /** Font size of the card body. */
  readonly size = input<NeoSize>('md');
}
