import { InjectionToken } from '@angular/core';
import type { NeoResponsiveSizeOptions } from '../neo.types';

/** Default sizes per screen width for components without their own responsiveSizeOptions. */
export const NEO_DEFAULT_RESPONSIVE_SIZE_OPTIONS: NeoResponsiveSizeOptions = {
  base: 'xs',
  xs: 'sm',
  md: 'md',
  lg: 'lg',
  xl: 'xl',
};

/**
 * Injection token for the default responsive size options. Override it at
 * root level to change the defaults for all components. Provide `null` to
 * turn the default responsive sizing off for a component or a subtree.
 */
export const NEO_RESPONSIVE_SIZE_DEFAULTS =
  new InjectionToken<NeoResponsiveSizeOptions | null>(
    'NEO_RESPONSIVE_SIZE_DEFAULTS',
    {
      providedIn: 'root',
      factory: () => NEO_DEFAULT_RESPONSIVE_SIZE_OPTIONS,
    },
  );
