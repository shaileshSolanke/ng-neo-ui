import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import type { NeoSize } from '../../neo.types';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';

/** Image for neo-loader. Shows the loader image path. */
@Component({
  selector: 'neo-loader-img',
  standalone: true,
  templateUrl: './neo-loader-img.component.html',
  styleUrl: './neo-loader-img.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'loaderImg' }],
  host: {
    '[attr.data-size]': 'size()',
  },
})
export class NeoLoaderImgComponent {
  /** Path or URL of the loader image. */
  readonly src = input<string>('');
  /** Font size of the loader image. */
  readonly size = input<NeoSize>('md');
}
