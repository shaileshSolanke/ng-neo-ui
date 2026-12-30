import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  booleanAttribute,
  inject,
  input,
  viewChild,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import { NeoInputBaseDirective } from 'ng-neo-ui/core';
import type { NeoSize } from 'ng-neo-ui/core';

/** Single line text input with shared input inputs and a press blink animation. */
@Component({
  selector: 'neo-input',
  standalone: true,
  imports: [NeoComponentDirective],
  templateUrl: './neo-input.component.html',
  styleUrl: './neo-input.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [{ provide: NEO_COMPONENT, useValue: 'input' }],
  host: {
    class: 'neo-component neo-inline-flex',
    '[attr.data-size]': 'neoHost.resolveSize(size())',
  },
})
export class NeoInputComponent extends NeoInputBaseDirective {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Font size of the input. */
  readonly size = input<NeoSize>('md');
  /** Native input type, such as `text` or `password`. */
  readonly type = input<string>('text');
  /** When true, the value cannot be changed. */
  readonly readonly = input(false, { transform: booleanAttribute });
  /** Value pattern that the input must match. */
  readonly pattern = input<string>('');
  /** Hint for the on-screen keyboard, such as `email` or `numeric`. */
  readonly inputmode = input<string>('');

  private readonly inputElement =
    viewChild.required<ElementRef<HTMLInputElement>>('input');

  /** Restarts the press blink animation on each input event. */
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
