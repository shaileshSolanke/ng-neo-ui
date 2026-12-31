import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  ViewChild,
  booleanAttribute,
  input,
} from '@angular/core';
import type { NeoContainerPadding } from 'ng-neo-ui/core';

/** Content child for neo-tabs. Holds the label and the panel content. */
@Component({
  selector: 'neo-tab',
  standalone: true,
  template: '<ng-template><ng-content /></ng-template>',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    style: 'display: none;',
  },
})
export class NeoTabComponent {
  /** Text shown on the tab button. */
  readonly label = input<string>('');
  /** Disabled tabs cannot be selected and the arrow keys skip them. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Inner padding of the panel card. */
  readonly padding = input<NeoContainerPadding>('md');

  /** Template with the panel content of this tab. */
  @ViewChild(TemplateRef, { static: true })
  readonly template!: TemplateRef<unknown>;
}
