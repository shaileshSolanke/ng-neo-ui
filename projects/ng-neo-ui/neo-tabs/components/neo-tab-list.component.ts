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
import type { NeoFullRadius, NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';
import { NeoButtonComponent } from 'ng-neo-ui/neo-button';
import { NeoTabComponent } from './neo-tab.component';

/** Tab list for neo-tabs. Shows one button for each neo-tab child. */
@Component({
  selector: 'neo-tab-list',
  standalone: true,
  imports: [NeoButtonComponent],
  templateUrl: './neo-tab-list.component.html',
  styleUrl: './neo-tab-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'tabList' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoTabListComponent),
    },
  ],
  host: {
    class: 'neo-tabs-list neo-flex neo-flex-wrap neo-gap-2',
    role: 'tablist',
    '[attr.data-size]': 'resolvedSize()',
    '[attr.aria-orientation]': 'orientation()',
    '[class.neo-tabs-list-vertical]': "orientation() === 'vertical'",
  },
})
export class NeoTabListComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Tabs to show. */
  readonly tabs = input.required<readonly NeoTabComponent[]>();
  /** Index of the active tab. */
  readonly activeIndex = input(0);
  /** Id pairs for the tab and panel of each tab. */
  readonly tabIds = input.required<
    readonly { tab: string; panel: string }[]
  >();
  /** Direction of the tab list. */
  readonly orientation = input<'horizontal' | 'vertical'>('horizontal');
  /** Font size of the tab buttons. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the tab list, passed to the tab buttons. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
  /** Corner radius of the tab buttons. */
  readonly tabRadius = input<NeoFullRadius>('md');

  /** Emits the index of the clicked tab. */
  readonly select = output<number>();
  /** Emits the keyboard event and index of the tab that has focus. */
  readonly tabKeydown = output<{ event: KeyboardEvent; index: number }>();
}
