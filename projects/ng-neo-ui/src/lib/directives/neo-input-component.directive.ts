import { Directive, booleanAttribute, input } from '@angular/core';
import type { NeoFullRadius } from '../components/neo.types';

@Directive()
export abstract class NeoInputBaseDirective {
  readonly radius = input<NeoFullRadius>('md');
  readonly placeholder = input<string>('');
  readonly name = input<string>('');
  readonly value = input<string>('');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly required = input(false, { transform: booleanAttribute });
  readonly autocomplete = input<string>('');
  readonly maxlength = input<string>('');
  readonly minlength = input<string>('');
}
