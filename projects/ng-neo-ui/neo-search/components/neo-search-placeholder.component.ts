import { Component, computed, forwardRef, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';

/**
 * Placeholder wrapper for neo-search.
 * Rendered around the custom placeholder content while the placeholder shows.
 */
@Component({
  selector: 'neo-search-placeholder',
  standalone: true,
  template: '<ng-content></ng-content>',
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'searchPlaceholder' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoSearchPlaceholderComponent),
    },
  ],
  host: {
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoSearchPlaceholderComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the placeholder. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the placeholder, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
}
