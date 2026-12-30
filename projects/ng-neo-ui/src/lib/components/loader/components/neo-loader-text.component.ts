import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { NeoSize } from '../../neo.types';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';

/** Text for neo-loader. Shows the loader message under the image. */
@Component({
  selector: 'neo-loader-text',
  standalone: true,
  templateUrl: './neo-loader-text.component.html',
  styleUrl: './neo-loader-text.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'loaderText' }],
  host: {
    '[attr.data-size]': 'size()',
  },
})
export class NeoLoaderTextComponent {
  /** Text shown under the loader image. */
  readonly text = input<string>('');
  /** Font size of the loader text. */
  readonly size = input<NeoSize>('md');
}
