import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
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
  providers: [
    { provide: NEO_COMPONENT, useValue: 'loaderImg' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoLoaderImgComponent),
    },
  ],
  host: {
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoLoaderImgComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Path or URL of the loader image. */
  readonly src = input<string>('');
  /** Font size of the loader image. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the loader image, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
}
