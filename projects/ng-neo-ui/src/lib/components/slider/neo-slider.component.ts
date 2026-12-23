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

@Component({
  selector: 'neo-slider',
  standalone: true,
  imports: [NeoComponentDirective],
  templateUrl: './neo-slider.component.html',
  styleUrl: './neo-slider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NEO_COMPONENT, useValue: 'slider' }],
})
export class NeoSliderComponent {
  /** Current value. Bind with `[(value)]` to update it. */
  readonly value = model(0);
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  readonly step = input(1, { transform: numberAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly showValue = input(false, { transform: booleanAttribute });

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
