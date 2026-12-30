import { Component, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';

/** Footer wrapper for neo-card. Holds the projected footer actions. */
@Component({
  selector: 'neo-card-footer',
  standalone: true,
  templateUrl: './neo-card-footer.component.html',
  styleUrl: './neo-card-footer.component.scss',
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'cardFooter' }],
  host: {
    class: 'neo-card-footer',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoCardFooterComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the card footer. */
  readonly size = input<NeoSize>('md');
}
