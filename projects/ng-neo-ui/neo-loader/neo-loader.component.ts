import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { NeoSize } from 'ng-neo-ui/core';
import { NeoLoaderService } from 'ng-neo-ui/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import { NeoMaskComponent } from 'ng-neo-ui/shared';
import { NeoLoaderContentComponent } from './components/neo-loader-content.component';
import { NeoLoaderImgComponent } from './components/neo-loader-img.component';
import { NeoLoaderTextComponent } from './components/neo-loader-text.component';

/**
 * Global loader component. Shows a fixed overlay with a mask, an image and
 * text when the NeoLoaderService is active.
 */
@Component({
  selector: 'neo-loader',
  standalone: true,
  templateUrl: './neo-loader.component.html',
  styleUrl: './neo-loader.component.scss',
  imports: [
    NeoMaskComponent,
    NeoLoaderContentComponent,
    NeoLoaderImgComponent,
    NeoLoaderTextComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'loader' }],
  host: {
    class: 'neo-flex neo-align-center neo-justify-center',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoLoaderComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the loader text. */
  readonly size = input<NeoSize>('md');

  /** Service that controls the visibility, image and text of the loader. */
  protected readonly loader = inject(NeoLoaderService);
}
