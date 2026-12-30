import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoFullRadius, NeoSize } from '../../neo.types';
import { NeoButtonComponent } from '../../button/neo-button.component';
import { NeoTabComponent } from './neo-tab.component';

/** Tab list for neo-tabs. Shows one button for each neo-tab child. */
@Component({
  selector: 'neo-tab-list',
  standalone: true,
  imports: [NeoButtonComponent],
  templateUrl: './neo-tab-list.component.html',
  styleUrl: './neo-tab-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'tabList' }],
  host: {
    class: 'neo-tabs-list neo-flex neo-flex-wrap neo-gap-2',
    role: 'tablist',
    '[attr.data-size]': 'size()',
    '[attr.aria-orientation]': 'orientation()',
    '[class.neo-tabs-list-vertical]': "orientation() === 'vertical'",
  },
})
export class NeoTabListComponent {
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
  /** Corner radius of the tab buttons. */
  readonly tabRadius = input<NeoFullRadius>('md');

  /** Emits the index of the clicked tab. */
  readonly select = output<number>();
  /** Emits the keyboard event and index of the tab that has focus. */
  readonly tabKeydown = output<{ event: KeyboardEvent; index: number }>();
}
