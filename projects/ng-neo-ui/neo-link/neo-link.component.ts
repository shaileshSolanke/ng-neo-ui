import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  inject,
  input,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoSize, NeoLinkVariant } from 'ng-neo-ui/core';

/** Link component. Use it on an anchor element with the `neoLink` attribute. */
@Component({
  selector: 'a[neoLink]',
  standalone: true,
  templateUrl: './neo-link.component.html',
  styleUrl: './neo-link.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'link' }],
  host: {
    class: 'neo-inline-flex neo-align-center neo-justify-center neo-gap-2 neo-text',
    '[attr.data-variant]': 'variant()',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '[attr.tabindex]': 'disabled() ? -1 : null',
    '(click)': 'onClick($event)',
  },
})
export class NeoLinkComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Color style of the link. */
  readonly variant = input<NeoLinkVariant>('default');
  /** Font size of the link. */
  readonly size = input<NeoSize>('md');
  /** When true, the link is not focusable and clicks do nothing. */
  readonly disabled = input(false, { transform: booleanAttribute });

  /** Blocks navigation and other click handlers while the link is disabled. */
  protected onClick(event: Event): void {
    if (this.disabled()) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }
}
