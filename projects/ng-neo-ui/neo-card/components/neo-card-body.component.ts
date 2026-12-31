import { Component, computed, forwardRef, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';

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
  providers: [
    { provide: NEO_COMPONENT, useValue: 'cardBody' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoCardBodyComponent),
    },
  ],
  host: {
    class: 'neo-card-body neo-font-normal',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoCardBodyComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the card body. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the card body, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
}
