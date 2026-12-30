/** Visual variant of neo-button. */
export type NeoButtonVariant =
  | 'default'
  | 'outlined'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'
  | 'ghost';
/** Visual variant of neo-link. */
export type NeoLinkVariant =
  | 'default'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info';
/** Font size used by neo components. */
export type NeoSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
/** Inner padding used by neo components. */
export type NeoPadding = 'none' | 'sm' | 'md' | 'lg';
/** Padding allowed on container components such as card and modal. */
export type NeoContainerPadding = 'none' | 'md' | 'lg';
/** Corner radius used by neo components. */
export type NeoRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
/** Radius with the pill shape. Only for button, input and tab buttons. */
export type NeoFullRadius = NeoRadius | 'full';
/** Color theme of the page. */
export type NeoTheme = 'light' | 'dark';
/** Element that neo-scrolltop scrolls: the page or the nearest scrollable parent. */
export type NeoScrolltopTarget = 'window' | 'parent';
/** Scroll behavior of neo-scrolltop: animated or instant. */
export type NeoScrolltopBehavior = 'smooth' | 'auto';
/** Screen corner of the neo-scrolltop button. */
export type NeoScrolltopPosition = 'bottom-right' | 'bottom-left' | 'bottom-center';
/** Side of the host element where the neo-tooltip bubble shows. */
export type NeoTooltipPosition = 'top' | 'bottom' | 'left' | 'right';
/** Action that shows the neo-tooltip: hover and focus, or click. */
export type NeoTooltipTrigger = 'hover' | 'click';
