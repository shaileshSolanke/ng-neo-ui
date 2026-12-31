import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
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
import type { NeoRadius, NeoSize, NeoSizeProvider } from 'ng-neo-ui/core';
import { NeoCardComponent } from 'ng-neo-ui/neo-card';
import { NeoTabComponent } from './neo-tab.component';

/** Tab body for neo-tabs. Shows the panel of the active tab only. */
@Component({
  selector: 'neo-tab-body',
  standalone: true,
  imports: [NgTemplateOutlet, NeoCardComponent],
  templateUrl: './neo-tab-body.component.html',
  styleUrl: './neo-tab-body.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'tabBody' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoTabBodyComponent),
    },
  ],
  host: {
    class: 'neo-tabs-body neo-flex-1',
    '[attr.data-size]': 'resolvedSize()',
  },
})
export class NeoTabBodyComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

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
  /** Resolved size of the tab body, passed to the panel cards. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
  /** Corner radius of the tab body card. */
  readonly tabBodyRadius = input<NeoRadius>('md');
}
