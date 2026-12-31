import { InjectionToken, Signal } from '@angular/core';
import type { NeoSize } from '../neo.types';

/** A component that passes its resolved size to child components. */
export interface NeoSizeProvider {
  /** Resolved size of the component that its children use. */
  readonly resolvedSize: Signal<NeoSize>;
}

/**
 * Injection token for the resolved size of the parent component.
 * A component provides it through `useExisting` on itself.
 */
export const NEO_PARENT_SIZE = new InjectionToken<NeoSizeProvider>(
  'NEO_PARENT_SIZE',
);
