import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';

/** Slide counter shown below the carousel slides. */
@Component({
  selector: 'neo-carousel-indicator',
  standalone: true,
  template: '{{ text() }}',
  styleUrl: './neo-carousel-indicator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'carouselIndicator' }],
  host: {
    class: 'neo-carousel-counter neo-block neo-text-center neo-font-bold',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoCarouselIndicatorComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Counter text shown below the slides, such as `1/3`. */
  readonly text = input<string>('');
  /** Font size of the carousel counter. */
  readonly size = input<NeoSize>('md');
}
