import { Component, computed, forwardRef, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';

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
  providers: [
    { provide: NEO_COMPONENT, useValue: 'cardFooter' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoCardFooterComponent),
    },
  ],
  host: {
    class: 'neo-card-footer',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoCardFooterComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the card footer. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the card footer, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
}
