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
 * Suggestion template for neo-search.
 * Put one ng-template inside. Context: `$implicit` (item), `index`.
 */
@Component({
  selector: 'neo-search-suggestion',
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
    { provide: NEO_COMPONENT, useValue: 'searchSuggestion' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoSearchSuggestionComponent),
    },
  ],
  host: {
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoSearchSuggestionComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the suggestions list. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the suggestions list, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));

  /** Template with the markup of one suggestion. */
  readonly template = contentChild(TemplateRef);
}
