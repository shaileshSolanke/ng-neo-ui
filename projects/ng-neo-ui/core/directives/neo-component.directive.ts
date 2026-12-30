import { Directive, ElementRef, InjectionToken, inject } from '@angular/core';
import {
  NEO_COMPONENTS,
  NEO_DEFAULT_CLASS,
  type NeoComponentName,
} from '../config/neo-components.config';

/** Injection token that tells a directive which neo component it belongs to. */
export const NEO_COMPONENT = new InjectionToken<NeoComponentName>(
  'NEO_COMPONENT',
);

/**
 * Base directive for neo components. Adds the default class and the classes
 * of the component to the host element.
 */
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
