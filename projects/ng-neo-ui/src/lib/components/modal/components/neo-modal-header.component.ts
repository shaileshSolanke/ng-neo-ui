import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoFullRadius, NeoSize } from '../../neo.types';
import { NeoButtonComponent } from '../../button/neo-button.component';

/** Header wrapper for neo-modal. Holds the title, subheader, projected content and close button. */
@Component({
  selector: 'neo-modal-header',
  standalone: true,
  imports: [NeoButtonComponent],
  templateUrl: './neo-modal-header.component.html',
  styleUrl: './neo-modal-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'modalHeader' }],
  host: {
    class: 'neo-modal-header neo-flex neo-flex-column',
    '[attr.data-size]': 'size()',
  },
})
export class NeoModalHeaderComponent {
  /** Title text shown at the top of the modal. */
  readonly header = input<string>('');
  /** Smaller muted text shown under the title. */
  readonly subheader = input<string>('');
  /** Corner radius of the close button. */
  readonly closeButtonRadius = input<NeoFullRadius>('md');
  /** Font size of the modal header. */
  readonly size = input<NeoSize>('md');

  /** Emits when the close button is clicked. */
  readonly close = output<void>();
}
