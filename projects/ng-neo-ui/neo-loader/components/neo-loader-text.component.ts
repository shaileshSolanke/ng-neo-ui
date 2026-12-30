import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import type { NeoSize } from 'ng-neo-ui/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';

/** Text for neo-loader. Shows the loader message under the image. */
@Component({
  selector: 'neo-loader-text',
  standalone: true,
  templateUrl: './neo-loader-text.component.html',
  styleUrl: './neo-loader-text.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'loaderText' }],
  host: {
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoLoaderTextComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Text shown under the loader image. */
  readonly text = input<string>('');
  /** Font size of the loader text. */
  readonly size = input<NeoSize>('md');
}
