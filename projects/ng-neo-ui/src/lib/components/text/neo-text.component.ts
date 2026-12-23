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
import type { NeoRadius } from '../neo.types';

@Component({
  selector: 'neo-text',
  standalone: true,
  imports: [NeoComponentDirective],
  templateUrl: './neo-text.component.html',
  styleUrl: './neo-text.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  providers: [{ provide: NEO_COMPONENT, useValue: 'text' }],
})
export class NeoTextComponent {
  readonly radius = input<NeoRadius>('md');
  readonly search = input(false, { transform: booleanAttribute });
  readonly type = input<string>('text');
  readonly placeholder = input<string>('');
  readonly name = input<string>('');
  readonly value = input<string>('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly readonly = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly autocomplete = input<string>('');
  readonly maxlength = input<string>('');
  readonly minlength = input<string>('');
  readonly pattern = input<string>('');
  readonly inputmode = input<string>('');

  private readonly inputElement =
    viewChild.required<ElementRef<HTMLInputElement>>('input');

  protected blink(): void {
    const input = this.inputElement().nativeElement;

    if (input.readOnly || input.disabled) {
      return;
    }

    input.classList.remove('neo-text-blink');
    // Force a reflow so the animation starts again on each input.
    void input.offsetWidth;
    input.classList.add('neo-text-blink');
  }
}
