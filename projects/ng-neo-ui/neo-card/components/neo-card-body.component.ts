import { Component, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';

/** Body wrapper for neo-card. Holds the projected card content. */
@Component({
  selector: 'neo-card-body',
  standalone: true,
  template: '<ng-content></ng-content>',
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'cardBody' }],
  host: {
    class: 'neo-card-body neo-font-normal',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoCardBodyComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the card body. */
  readonly size = input<NeoSize>('md');
}
