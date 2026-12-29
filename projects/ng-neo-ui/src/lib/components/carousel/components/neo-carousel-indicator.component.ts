import { ChangeDetectionStrategy, Component, input } from '@angular/core';

@Component({
  selector: 'neo-carousel-indicator',
  standalone: true,
  template: '{{ text() }}',
  styleUrl: './neo-carousel-indicator.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'neo-carousel-counter neo-block neo-text-center neo-font-bold',
  },
})
export class NeoCarouselIndicatorComponent {
  /** Counter text shown below the slides, such as `1/3`. */
  readonly text = input<string>('');
}
