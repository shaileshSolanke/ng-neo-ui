import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  inject,
  input,
  output,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';

/**
 * Mask used behind overlays such as modal, search and loader.
 * It fills the overlay area, dims the page, and emits when clicked.
 */
@Component({
  selector: 'neo-mask',
  standalone: true,
  template: '',
  styleUrl: './neo-mask.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'mask' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoMaskComponent),
    },
  ],
  host: {
    'aria-hidden': 'true',
    '[attr.data-size]': 'resolvedSize()',
    '(click)': 'maskClick.emit()',
  },
})
export class NeoMaskComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the mask. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the mask, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));

  /** Fires when the user clicks the mask. */
  readonly maskClick = output<void>();
}
