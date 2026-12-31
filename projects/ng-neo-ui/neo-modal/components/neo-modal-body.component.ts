import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';

/** Body wrapper for neo-modal. Holds the projected modal content. */
@Component({
  selector: 'neo-modal-body',
  standalone: true,
  template: '<ng-content></ng-content>',
  styleUrl: './neo-modal-body.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'modalBody' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoModalBodyComponent),
    },
  ],
  host: {
    class: 'neo-modal-body neo-flex-1',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoModalBodyComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the modal body. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the modal body, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
}
