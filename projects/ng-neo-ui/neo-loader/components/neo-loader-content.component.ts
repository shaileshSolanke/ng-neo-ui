import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { NeoSize } from 'ng-neo-ui/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';

/** Content panel for neo-loader. Holds the loader image and text. */
@Component({
  selector: 'neo-loader-content',
  standalone: true,
  templateUrl: './neo-loader-content.component.html',
  styleUrl: './neo-loader-content.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'loaderContent' }],
  host: {
    class:
      'neo-loader-panel neo-flex neo-flex-column neo-align-center neo-gap-2 neo-text',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoLoaderContentComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the loader content. */
  readonly size = input<NeoSize>('md');
}
