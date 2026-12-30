import { Component, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';

/** Header wrapper for neo-card. Shows the title, subheader and projected content. */
@Component({
  selector: 'neo-card-header',
  standalone: true,
  templateUrl: './neo-card-header.component.html',
  styleUrl: './neo-card-header.component.scss',
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'cardHeader' }],
  host: {
    class: 'neo-card-header',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoCardHeaderComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Title text shown in the header. */
  readonly header = input<string>('');
  /** Smaller muted text shown under the title. */
  readonly subheader = input<string>('');
  /** Font size of the card header. */
  readonly size = input<NeoSize>('md');
}
