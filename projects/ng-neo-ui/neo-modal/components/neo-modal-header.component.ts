import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  inject,
  input,
  output,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoFullRadius, NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';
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
  providers: [
    { provide: NEO_COMPONENT, useValue: 'modalHeader' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoModalHeaderComponent),
    },
  ],
  host: {
    class: 'neo-modal-header neo-flex neo-flex-column',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoModalHeaderComponent implements NeoSizeProvider {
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
  /** Resolved size of the modal header, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));

  /** Emits when the close button is clicked. */
  readonly close = output<void>();
}
