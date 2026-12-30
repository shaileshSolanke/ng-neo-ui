import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoSize } from '../../neo.types';

/** Body wrapper for neo-modal. Holds the projected modal content. */
@Component({
  selector: 'neo-modal-body',
  standalone: true,
  template: '<ng-content></ng-content>',
  styleUrl: './neo-modal-body.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'modalBody' }],
  host: {
    class: 'neo-modal-body neo-flex-1',
    '[attr.data-size]': 'size()',
  },
})
export class NeoModalBodyComponent {
  /** Font size of the modal body. */
  readonly size = input<NeoSize>('md');
}
