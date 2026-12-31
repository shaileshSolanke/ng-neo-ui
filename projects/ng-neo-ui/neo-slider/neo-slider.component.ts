import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
  model,
  numberAttribute,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoRadius, NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';

/** Range slider with a filled track, a thumb and an optional value label. */
@Component({
  selector: 'neo-slider',
  standalone: true,
  imports: [NeoComponentDirective],
  templateUrl: './neo-slider.component.html',
  styleUrl: './neo-slider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'slider' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoSliderComponent),
    },
  ],
  host: {
    '[style.--neo-slider-radius]': 'radiusVar()',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoSliderComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Current value. Bind with `[(value)]` to update it. */
  readonly value = model(0);
  /** Lowest value of the range. */
  readonly min = input(0, { transform: numberAttribute });
  /** Highest value of the range. */
  readonly max = input(100, { transform: numberAttribute });
  /** Step size between values. */
  readonly step = input(1, { transform: numberAttribute });
  /** When true, the slider cannot be moved. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** When true, the current value shows next to the slider. */
  readonly showValue = input(false, { transform: booleanAttribute });
  /** Corner radius of the slider input and thumb. */
  readonly radius = input<NeoRadius>('md');
  /** Font size of the slider input. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the slider, passed to its range input and child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));

  /** Radius token for the slider input and thumb. */
  protected readonly radiusVar = computed(
    () => `var(--neo-radius-${this.radius()})`,
  );

  /** Percentage of the track that is filled from the left. */
  protected readonly progress = computed(() => {
    const min = this.min();
    const max = this.max();
    if (max <= min) {
      return 0;
    }

    const value = Math.min(Math.max(this.value(), min), max);
    return ((value - min) / (max - min)) * 100;
  });

  /** Updates the value from the native range input. */
  protected onInput(event: Event): void {
    this.value.set(Number((event.target as HTMLInputElement).value));
  }
}
