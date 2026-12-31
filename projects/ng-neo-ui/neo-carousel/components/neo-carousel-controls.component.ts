import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  inject,
  input,
  output,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoFullRadius, NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';
import { NeoButtonComponent } from 'ng-neo-ui/neo-button';

/** Previous and next buttons of neo-carousel. */
@Component({
  selector: 'neo-carousel-controls',
  standalone: true,
  imports: [NeoButtonComponent],
  templateUrl: './neo-carousel-controls.component.html',
  styleUrl: './neo-carousel-controls.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'carouselControls' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoCarouselControlsComponent),
    },
  ],
  host: {
    class: 'neo-flex neo-align-center neo-gap-3',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoCarouselControlsComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** When false, the previous and next buttons are not shown. */
  readonly show = input(true);
  /** When false, the previous button is disabled. */
  readonly canPrevious = input(true);
  /** When false, the next button is disabled. */
  readonly canNext = input(true);
  /** Font size of the carousel controls. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the carousel controls, passed to its buttons. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
  /** Corner radius of the carousel control buttons. */
  readonly controlsRadius = input<NeoFullRadius>('md');

  /** Emits when the previous button is clicked. */
  readonly previous = output<void>();
  /** Emits when the next button is clicked. */
  readonly next = output<void>();
}
