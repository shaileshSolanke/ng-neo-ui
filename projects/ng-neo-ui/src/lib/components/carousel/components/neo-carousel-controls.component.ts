import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoFullRadius, NeoSize } from '../../neo.types';
import { NeoButtonComponent } from '../../button/neo-button.component';

@Component({
  selector: 'neo-carousel-controls',
  standalone: true,
  imports: [NeoButtonComponent],
  templateUrl: './neo-carousel-controls.component.html',
  styleUrl: './neo-carousel-controls.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'carouselControls' }],
  host: {
    class: 'neo-flex neo-align-center neo-gap-3',
    '[attr.data-size]': 'size()',
  },
})
export class NeoCarouselControlsComponent {
  /** When false, the previous and next buttons are not shown. */
  readonly show = input(true);
  /** When false, the previous button is disabled. */
  readonly canPrevious = input(true);
  /** When false, the next button is disabled. */
  readonly canNext = input(true);
  /** Font size of the carousel controls. */
  readonly size = input<NeoSize>('md');
  /** Corner radius of the carousel control buttons. */
  readonly controlsRadius = input<NeoFullRadius>('md');

  readonly previous = output<void>();
  readonly next = output<void>();
}
