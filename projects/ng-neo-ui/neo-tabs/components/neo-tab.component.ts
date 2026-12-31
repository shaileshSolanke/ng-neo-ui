import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewChild,
  booleanAttribute,
  computed,
  forwardRef,
  inject,
  input,
  signal,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type {
  NeoContainerPadding,
  NeoSize,
  NeoSizeProvider,
} from 'ng-neo-ui/core';

/** Content child for neo-tabs. Holds the label and the panel content. */
@Component({
  selector: 'neo-tab',
  standalone: true,
  template: '<ng-template><ng-content /></ng-template>',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'tab' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoTabComponent),
    },
  ],
  host: {
    style: 'display: none;',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoTabComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Text shown on the tab button. */
  readonly label = input<string>('');
  /** Disabled tabs cannot be selected and the arrow keys skip them. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Inner padding of the panel card. */
  readonly padding = input<NeoContainerPadding>('md');
  /** Font size of the tab. Defaults to the parent tabs size. */
  readonly size = input<NeoSize | null>(null);

  /** Size passed from the parent tabs. `null` when there is no parent. */
  readonly tabsSize = signal<NeoSize | null>(null);

  /** Tab size: own responsive options, parent tabs size, then own size. */
  readonly resolvedSize = computed(() =>
    this.neoHost.resolveSize(this.size() ?? 'md', this.tabsSize()),
  );

  /** Template with the panel content of this tab. */
  @ViewChild(TemplateRef, { static: true })
  readonly template!: TemplateRef<unknown>;
}
