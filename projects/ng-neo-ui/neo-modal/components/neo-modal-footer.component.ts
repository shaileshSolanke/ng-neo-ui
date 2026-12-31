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

/** Footer wrapper for neo-modal. Holds the projected modal actions. */
@Component({
  selector: 'neo-modal-footer',
  standalone: true,
  template: '<ng-content></ng-content>',
  styleUrl: './neo-modal-footer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'modalFooter' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoModalFooterComponent),
    },
  ],
  host: {
    class: 'neo-modal-footer',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoModalFooterComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the modal footer. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the modal footer, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
}
