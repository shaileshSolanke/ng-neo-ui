import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoSize } from '../../neo.types';

/** Footer wrapper for neo-modal. Holds the projected modal actions. */
@Component({
  selector: 'neo-modal-footer',
  standalone: true,
  template: '<ng-content></ng-content>',
  styleUrl: './neo-modal-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'modalFooter' }],
  host: {
    class: 'neo-modal-footer',
    '[attr.data-size]': 'size()',
  },
})
export class NeoModalFooterComponent {
  /** Font size of the modal footer. */
  readonly size = input<NeoSize>('md');
}
