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
 * Roll item for neo-search.
 * Put one ng-template inside. The component rolls through all items in a loop.
 */
@Component({
  selector: 'neo-search-placeholder-roll',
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
    { provide: NEO_COMPONENT, useValue: 'searchPlaceholderRoll' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoSearchPlaceholderRollComponent),
    },
  ],
  host: {
    style: 'display: block;',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoSearchPlaceholderRollComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the rolling placeholder. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the rolling placeholder, passed to its child components. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));

  /** Template with one roll item. */
  readonly template = contentChild(TemplateRef);
}
