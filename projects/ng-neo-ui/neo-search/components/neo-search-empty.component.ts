import {
  Component,
  TemplateRef,
  computed,
  contentChild,
  forwardRef,
  inject,
  input,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';

/**
 * Empty state for neo-search.
 * Put one ng-template inside. Shown when a valid search has no suggestions.
 */
@Component({
  selector: 'neo-search-empty',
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
    { provide: NEO_COMPONENT, useValue: 'searchEmpty' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoSearchEmptyComponent),
    },
  ],
  host: {
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoSearchEmptyComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the empty state. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the empty state, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));

  /** Template with the empty state content. */
  readonly template = contentChild(TemplateRef);
}
