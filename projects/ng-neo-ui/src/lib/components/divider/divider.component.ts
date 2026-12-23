import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import type {
  NeoDividerMargin,
  NeoDividerOrientation,
  NeoDividerVariant,
} from '../neo.types';

@Component({
  selector: 'neo-divider',
  standalone: true,
  templateUrl: './divider.component.html',
  styleUrl: './divider.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'divider' }],
  host: {
    role: 'separator',
    '[attr.data-orientation]': 'orientation()',
    '[attr.data-variant]': 'variant()',
    '[attr.data-margin]': 'margin()',
    '[attr.aria-orientation]': 'orientation()',
  },
})
export class NeoDividerComponent {
  /** `horizontal` draws a bottom border. `vertical` draws a left border. */
  readonly orientation = input<NeoDividerOrientation>('horizontal');
  /** `default` uses the text color. `muted` uses the muted text color. */
  readonly variant = input<NeoDividerVariant>('default');
  /** Space on each side of the line: `sm` 0.25em, `md` 0.5em, `lg` 0.75em, `xl` 1em. */
  readonly margin = input<NeoDividerMargin>('md');
}
