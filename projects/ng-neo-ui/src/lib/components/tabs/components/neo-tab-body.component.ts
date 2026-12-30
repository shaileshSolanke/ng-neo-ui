import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../../directives/neo-component.directive';
import type { NeoRadius, NeoSize } from '../../neo.types';
import { NeoCardComponent } from '../../card/neo-card.component';
import { NeoTabComponent } from './neo-tab.component';

/** Tab body for neo-tabs. Shows the panel of the active tab only. */
@Component({
  selector: 'neo-tab-body',
  standalone: true,
  imports: [NgTemplateOutlet, NeoCardComponent],
  templateUrl: './neo-tab-body.component.html',
  styleUrl: './neo-tab-body.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'tabBody' }],
  host: {
    class: 'neo-tabs-body neo-flex-1',
    '[attr.data-size]': 'size()',
  },
})
export class NeoTabBodyComponent {
  /** Tabs whose panel content is shown. */
  readonly tabs = input.required<readonly NeoTabComponent[]>();
  /** Index of the active tab. */
  readonly activeIndex = input(0);
  /** Id pairs for the tab and panel of each tab. */
  readonly tabIds = input.required<
    readonly { tab: string; panel: string }[]
  >();
  /** Font size of the panel content. */
  readonly size = input<NeoSize>('md');
  /** Corner radius of the tab body card. */
  readonly tabBodyRadius = input<NeoRadius>('md');
}
