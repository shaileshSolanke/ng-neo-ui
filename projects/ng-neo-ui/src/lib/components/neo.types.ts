export type NeoButtonVariant =
  | 'default'
  | 'outlined'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'ghost';
export type NeoLinkVariant =
  | 'default'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';
export type NeoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type NeoPadding = 'none' | 'sm' | 'md' | 'lg';
export type NeoContainerPadding = 'none' | 'md' | 'lg';
export type NeoRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
/** Radius with the pill shape. Only for button, input and tab buttons. */
export type NeoFullRadius = NeoRadius | 'full';
export type NeoTheme = 'light' | 'dark';
export type NeoScrolltopTarget = 'window' | 'parent';
export type NeoScrolltopBehavior = 'smooth' | 'auto';
export type NeoScrolltopPosition = 'bottom-right' | 'bottom-left' | 'bottom-center';
export type NeoTooltipPosition = 'top' | 'bottom' | 'left' | 'right';
export type NeoTooltipTrigger = 'hover' | 'click';
