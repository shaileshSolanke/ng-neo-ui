import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import type { NeoSize, NeoLinkVariant } from '../neo.types';

@Component({
  selector: 'a[neoLink]',
  standalone: true,
  templateUrl: './neo-link.component.html',
  styleUrl: './neo-link.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'link' }],
  host: {
    class: 'neo-inline-flex neo-align-center neo-justify-center neo-gap-2 neo-text',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'size()',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '[attr.tabindex]': 'disabled() ? -1 : null',
    '(click)': 'onClick($event)',
  },
})
export class NeoLinkComponent {
  readonly variant = input<NeoLinkVariant>('default');
  readonly size = input<NeoSize>('md');
  readonly disabled = input(false, { transform: booleanAttribute });

  protected onClick(event: Event): void {
    if (this.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
