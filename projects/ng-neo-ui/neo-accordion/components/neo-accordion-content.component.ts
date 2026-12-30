import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';

/** Content wrapper for neo-accordion-item. Holds the projected item content. */
@Component({
  selector: 'neo-accordion-content',
  standalone: true,
  templateUrl: './neo-accordion-content.component.html',
  styleUrl: './neo-accordion-content.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'accordionContent' }],
  host: {
    class: 'neo-accordion-content neo-font-normal',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoAccordionContentComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the accordion content. */
  readonly size = input<NeoSize>('md');
}
