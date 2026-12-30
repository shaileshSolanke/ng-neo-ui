import { Directive, booleanAttribute, input } from '@angular/core';
import type { NeoFullRadius } from '../neo.types';

/** Shared inputs for neo-input and neo-search. */
@Directive()
export abstract class NeoInputBaseDirective {
  /** Corner radius of the input. `full` makes it pill shaped. */
  readonly radius = input<NeoFullRadius>('md');
  /** Placeholder text shown when the input is empty. */
  readonly placeholder = input<string>('');
  /** Name attribute of the input. */
  readonly name = input<string>('');
  /** Current value of the input. */
  readonly value = input<string>('');
  /** When true, the input cannot be edited or focused. */
  readonly disabled = input(false, { transform: booleanAttribute });
  /** When true, the input needs a value before form submit. */
  readonly required = input(false, { transform: booleanAttribute });
  /** Autocomplete hint for the browser. */
  readonly autocomplete = input<string>('');
  /** Maximum number of characters. */
  readonly maxlength = input<string>('');
  /** Minimum number of characters. */
  readonly minlength = input<string>('');
}
