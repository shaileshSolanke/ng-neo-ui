import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  inject,
  input,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import type { NeoContainerPadding, NeoRadius, NeoSize } from 'ng-neo-ui/core';
import { NeoCardBodyComponent } from './components/neo-card-body.component';
import { NeoCardFooterComponent } from './components/neo-card-footer.component';
import { NeoCardHeaderComponent } from './components/neo-card-header.component';

/**
 * Card component. A bordered and shadowed container with header, body and
 * footer parts. It can act as a clickable button.
 */
@Component({
  selector: 'neo-card',
  standalone: true,
  templateUrl: './neo-card.component.html',
  styleUrl: './neo-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'card' }],
  host: {
    class: 'neo-flex neo-flex-column neo-text',
    '[class.neo-card-clickable]': 'clickable()',
    '[class.neo-clickable]': 'clickable()',
    '[attr.data-padding]': 'padding()',
    '[attr.data-radius]': 'radius()',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
    '[attr.tabindex]': 'clickable() && !disabled() ? 0 : null',
    '[attr.role]': 'clickable() ? "button" : null',
    '[attr.aria-disabled]': 'disabled() ? "true" : null',
    '(keydown)': 'onKeydown($event)',
  },
  imports: [
    NeoCardHeaderComponent,
    NeoCardBodyComponent,
    NeoCardFooterComponent,
  ],
})
export class NeoCardComponent {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Title text shown in the card header. */
  readonly header = input<string>('');
  /** Smaller muted text shown under the title. */
  readonly subheader = input<string>('');
  /** When true, the card shows pointer styles and fires click and keyboard events. */
  readonly clickable = input(false, { transform: booleanAttribute });
  /** When true, the card shows a divider line. */
  readonly divider = input(true, { transform: booleanAttribute });
  /** When true, clicks and keyboard activation do nothing. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** Inner padding of the card. */
  readonly padding = input<NeoContainerPadding>('md');
  /** Corner radius of the card. */
  readonly radius = input<NeoRadius>('md');
  /** Font size of the card and its parts. */
  readonly size = input<NeoSize>('md');

  private readonly elementRef = inject(ElementRef<HTMLElement>);

  constructor() {
    // Use capture so a disabled card blocks the click before (click) bindings run.
    this.elementRef.nativeElement.addEventListener(
      'click',
      (event: MouseEvent) => {
        if (!this.disabled()) {
          return;
        }

        event.preventDefault();
        event.stopImmediatePropagation();
      },
      true,
    );
  }

  /** Turns Enter and Space on a clickable card into a click. */
  protected onKeydown(event: KeyboardEvent): void {
    if (!this.clickable() || this.disabled()) {
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      this.elementRef.nativeElement.click();
    }
  }
}
