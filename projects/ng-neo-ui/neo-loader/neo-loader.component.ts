import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';
import { NeoLoaderService } from 'ng-neo-ui/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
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
  providers: [
    { provide: NEO_COMPONENT, useValue: 'loader' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoLoaderComponent),
    },
  ],
  host: {
    class: 'neo-flex neo-align-center neo-justify-center',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoLoaderComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the loader text. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the loader, passed to its parts. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));

  /** Service that controls the visibility, image and text of the loader. */
  protected readonly loader = inject(NeoLoaderService);
}
