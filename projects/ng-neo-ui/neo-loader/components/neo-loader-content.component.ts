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
  providers: [
    { provide: NEO_COMPONENT, useValue: 'loaderContent' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoLoaderContentComponent),
    },
  ],
  host: {
    class:
      'neo-loader-panel neo-flex neo-flex-column neo-align-center neo-gap-2 neo-text',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoLoaderContentComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the loader content. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the loader content, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
}
