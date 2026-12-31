import {
  ChangeDetectionStrategy,
  Component,
  computed,
  forwardRef,
  inject,
  input,
  model,
  signal,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NEO_RESPONSIVE_SIZE_DEFAULTS,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';
import { NeoAccordionContentComponent } from './neo-accordion-content.component';

/** Counter that gives each accordion item unique trigger and panel ids. */
let accordionItemCount = 0;

/** One section of the accordion: a header button and a collapsible content panel. */
@Component({
  selector: 'neo-accordion-item',
  standalone: true,
  templateUrl: './neo-accordion-item.component.html',
  styleUrl: './neo-accordion-item.component.scss',
  imports: [NeoAccordionContentComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'accordionItem' },
    // The item takes the size from its parent accordion. No default responsive size.
    { provide: NEO_RESPONSIVE_SIZE_DEFAULTS, useValue: null },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoAccordionItemComponent),
    },
  ],
  host: {
    class: 'neo-block neo-text',
    '[class.neo-accordion-item-open]': 'expanded()',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoAccordionItemComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Text shown in the item header. */
  readonly label = input<string>('');
  /** When true, the item content is shown. Bind with `[(expanded)]`. */
  readonly expanded = model(false);
  /** Font size of the item. Defaults to the parent accordion size. */
  readonly size = input<NeoSize | null>(null);

  /** Size passed from the parent accordion. */
  readonly accordionSize = signal<NeoSize>('md');

  /** Item size: own responsive options, own size, or the parent accordion size. */
  readonly resolvedSize = computed(() =>
    this.neoHost.resolveOwnSize(this.size() ?? this.accordionSize()),
  );

  /** Id for the header button, linked from the panel. */
  protected readonly triggerId = `neo-accordion-trigger-${++accordionItemCount}`;
  /** Id for the content panel, linked from the header button. */
  protected readonly panelId = `neo-accordion-panel-${accordionItemCount}`;

  /** Opens or closes the item. */
  protected toggle(): void {
    this.expanded.update((value) => !value);
  }
}
