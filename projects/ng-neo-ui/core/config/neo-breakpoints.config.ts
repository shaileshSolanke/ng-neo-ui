import type { NeoBreakpoint } from '../neo.types';

/** Minimum screen width in pixels for each breakpoint of responsiveSizeOptions. */
export const NEO_BREAKPOINTS: Readonly<Record<NeoBreakpoint, number>> = {
  xs: 420,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
};
