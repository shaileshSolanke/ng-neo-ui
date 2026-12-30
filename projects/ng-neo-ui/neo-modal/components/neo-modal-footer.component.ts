import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';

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
  providers: [{ provide: NEO_COMPONENT, useValue: 'modalFooter' }],
  host: {
    class: 'neo-modal-footer',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoModalFooterComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the modal footer. */
  readonly size = input<NeoSize>('md');
}
