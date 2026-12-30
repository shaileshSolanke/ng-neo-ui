import { Directive, ElementRef, InjectionToken, inject } from '@angular/core';
import {
  NEO_COMPONENTS,
  NEO_DEFAULT_CLASS,
  type NeoComponentName,
} from '../config/neo-components.config';

export const NEO_COMPONENT = new InjectionToken<NeoComponentName>(
  'NEO_COMPONENT',
);

@Directive({
  selector: '[neoComponentBase]',
  standalone: true,
})
export class NeoComponentDirective {
  constructor() {
    const element = inject(ElementRef<HTMLElement>).nativeElement;
    const name = inject(NEO_COMPONENT);

    element.classList.add(NEO_DEFAULT_CLASS, ...NEO_COMPONENTS[name].classes);
  }
}
