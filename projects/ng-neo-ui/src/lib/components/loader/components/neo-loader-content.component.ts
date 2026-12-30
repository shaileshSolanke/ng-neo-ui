import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { NeoSize } from '../../neo.types';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';

/** Content panel for neo-loader. Holds the loader image and text. */
@Component({
  selector: 'neo-loader-content',
  standalone: true,
  templateUrl: './neo-loader-content.component.html',
  styleUrl: './neo-loader-content.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'loaderContent' }],
  host: {
    class:
      'neo-loader-panel neo-flex neo-flex-column neo-align-center neo-gap-2 neo-text',
    '[attr.data-size]': 'size()',
  },
})
export class NeoLoaderContentComponent {
  /** Font size of the loader content. */
  readonly size = input<NeoSize>('md');
}
