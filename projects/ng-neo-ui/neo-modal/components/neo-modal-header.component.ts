import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoFullRadius, NeoSize } from 'ng-neo-ui/core';
import { NeoButtonComponent } from 'ng-neo-ui/neo-button';

/** Header wrapper for neo-modal. Holds the title, subheader, projected content and close button. */
@Component({
  selector: 'neo-modal-header',
  standalone: true,
  imports: [NeoButtonComponent],
  templateUrl: './neo-modal-header.component.html',
  styleUrl: './neo-modal-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'modalHeader' }],
  host: {
    class: 'neo-modal-header neo-flex neo-flex-column',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoModalHeaderComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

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
