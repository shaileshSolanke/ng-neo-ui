import { Component, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';

/** Header wrapper for neo-card. Shows the title, subheader and projected content. */
@Component({
  selector: 'neo-card-header',
  standalone: true,
  templateUrl: './neo-card-header.component.html',
  styleUrl: './neo-card-header.component.scss',
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'cardHeader' }],
  host: {
    class: 'neo-card-header',
    '[attr.data-size]': 'size()',
  },
})
export class NeoCardHeaderComponent {
  /** Title text shown in the header. */
  readonly header = input<string>('');
  /** Smaller muted text shown under the title. */
  readonly subheader = input<string>('');
  /** Font size of the card header. */
  readonly size = input<NeoSize>('md');
}
