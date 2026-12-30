import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { NeoSize } from 'ng-neo-ui/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';

/** Image for neo-loader. Shows the loader image path. */
@Component({
  selector: 'neo-loader-img',
  standalone: true,
  templateUrl: './neo-loader-img.component.html',
  styleUrl: './neo-loader-img.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'loaderImg' }],
  host: {
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoLoaderImgComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Path or URL of the loader image. */
  readonly src = input<string>('');
  /** Font size of the loader image. */
  readonly size = input<NeoSize>('md');
}
