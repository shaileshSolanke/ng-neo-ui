import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
  model,
  numberAttribute,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import type { NeoRadius } from '../neo.types';

@Component({
  selector: 'neo-slider',
  standalone: true,
  imports: [NeoComponentDirective],
  templateUrl: './neo-slider.component.html',
  styleUrl: './neo-slider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NEO_COMPONENT, useValue: 'slider' }],
  host: {
    '[style.--neo-slider-radius]': 'radiusVar()',
  },
})
export class NeoSliderComponent {
  /** Current value. Bind with `[(value)]` to update it. */
  readonly value = model(0);
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  readonly step = input(1, { transform: numberAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly showValue = input(false, { transform: booleanAttribute });
  /** Corner radius of the slider input and thumb. */
  readonly radius = input<NeoRadius>('md');

  /** Radius token for the slider input and thumb. */
  protected readonly radiusVar = computed(
    () => `var(--neo-radius-${this.radius()})`,
  );

  protected readonly progress = computed(() => {
    const min = this.min();
    const max = this.max();
    if (max <= min) {
      return 0;
    }

    const value = Math.min(Math.max(this.value(), min), max);
    return ((value - min) / (max - min)) * 100;
  });

  protected onInput(event: Event): void {
    this.value.set(Number((event.target as HTMLInputElement).value));
  }
}
