import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { NeoButtonComponent } from '../../button/neo-button.component';

@Component({
  selector: 'neo-carousel-controls',
  standalone: true,
  imports: [NeoButtonComponent],
  templateUrl: './neo-carousel-controls.component.html',
  styleUrl: './neo-carousel-controls.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'neo-flex neo-align-center neo-gap-3',
  },
})
export class NeoCarouselControlsComponent {
  /** When false, the previous and next buttons are not shown. */
  readonly show = input(true);
  /** When false, the previous button is disabled. */
  readonly canPrevious = input(true);
  /** When false, the next button is disabled. */
  readonly canNext = input(true);

  readonly previous = output<void>();
  readonly next = output<void>();
}
