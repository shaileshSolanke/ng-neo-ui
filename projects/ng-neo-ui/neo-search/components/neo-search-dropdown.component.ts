import { Component, computed, forwardRef, inject, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';

/**
 * Dropdown panel wrapper for neo-search.
 * Stays open while the state changes inside it, so the open animation plays once.
 */
@Component({
  selector: 'neo-search-dropdown',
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
    { provide: NEO_COMPONENT, useValue: 'searchDropdown' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoSearchDropdownComponent),
    },
  ],
  host: {
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoSearchDropdownComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the dropdown. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the dropdown, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
}
