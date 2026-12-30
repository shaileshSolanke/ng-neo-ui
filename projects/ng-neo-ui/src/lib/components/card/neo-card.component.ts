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
} from '../../directives/neo-component.directive';
import type { NeoContainerPadding, NeoRadius, NeoSize } from '../neo.types';
import { NeoCardBodyComponent } from './components/neo-card-body.component';
import { NeoCardFooterComponent } from './components/neo-card-footer.component';
import { NeoCardHeaderComponent } from './components/neo-card-header.component';

@Component({
  selector: 'neo-card',
  standalone: true,
  templateUrl: './neo-card.component.html',
  styleUrl: './neo-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [NeoComponentDirective],
  providers: [{ provide: NEO_COMPONENT, useValue: 'card' }],
  host: {
    class: 'neo-flex neo-flex-column neo-text',
    '[class.neo-card-clickable]': 'clickable()',
    '[class.neo-clickable]': 'clickable()',
    '[attr.data-padding]': 'padding()',
    '[attr.data-radius]': 'radius()',
    '[attr.data-size]': 'size()',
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
  readonly header = input<string>('');
  readonly subheader = input<string>('');
  readonly clickable = input(false, { transform: booleanAttribute });
  readonly divider = input(true, { transform: booleanAttribute });
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly padding = input<NeoContainerPadding>('md');
  readonly radius = input<NeoRadius>('md');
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
