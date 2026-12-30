import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  input,
  viewChild,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
} from '../../directives/neo-component.directive';
import { NeoInputBaseDirective } from '../../directives/neo-input-component.directive';
import type { NeoSize } from '../neo.types';

@Component({
  selector: 'neo-input',
  standalone: true,
  imports: [NeoComponentDirective],
  templateUrl: './neo-input.component.html',
  styleUrl: './neo-input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NEO_COMPONENT, useValue: 'input' }],
  host: {
    class: 'neo-inline-flex',
  },
})
export class NeoInputComponent extends NeoInputBaseDirective {
  /** Font size of the input. */
  readonly size = input<NeoSize>('md');
  readonly type = input<string>('text');
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly pattern = input<string>('');
  readonly inputmode = input<string>('');

  private readonly inputElement =
    viewChild.required<ElementRef<HTMLInputElement>>('input');

  protected blink(): void {
    const input = this.inputElement().nativeElement;

    if (input.readOnly || input.disabled) {
      return;
    }

    input.classList.remove('neo-input-blink');
    // Force a reflow so the animation starts again on each input.
    void input.offsetWidth;
    input.classList.add('neo-input-blink');
  }
}
