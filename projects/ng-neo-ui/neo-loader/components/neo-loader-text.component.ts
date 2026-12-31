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
  providers: [
    { provide: NEO_COMPONENT, useValue: 'loaderText' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoLoaderTextComponent),
    },
  ],
  host: {
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoLoaderTextComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Text shown under the loader image. */
  readonly text = input<string>('');
  /** Font size of the loader text. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the loader text, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
}
