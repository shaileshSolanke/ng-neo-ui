import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import type { NeoFullRadius, NeoSize, NeoButtonVariant } from '../neo.types';

@Component({
  selector: 'button[neoButton]',
  standalone: true,
  templateUrl: './neo-button.component.html',
  styleUrl: './neo-button.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'button' }],
  host: {
    class:
      'neo-inline-flex neo-align-center neo-justify-center neo-gap-2',
    '[class.neo-button-loading]': 'loading()',
    '[class.neo-button-icon]': 'icon()',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[attr.data-radius]': 'radius()',
    '[attr.type]': 'type()',
    '[attr.disabled]': 'isDisabled() ? "" : null',
    '[attr.aria-busy]': 'loading() ? "true" : null',
  },
})
export class NeoButtonComponent {
  readonly variant = input<NeoButtonVariant>('default');
  readonly size = input<NeoSize>('md');
  readonly radius = input<NeoFullRadius>('md');
  readonly type = input<'button' | 'submit' | 'reset'>('button');
  readonly label = input<string>('');
  readonly loadingLabel = input<string>('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly icon = input(false, { transform: booleanAttribute });

  protected readonly isDisabled = computed(
    () => this.disabled() || this.loading(),
  );

  protected readonly displayLabel = computed(() =>
    this.loading() && this.loadingLabel() ? this.loadingLabel() : this.label(),
  );
}
