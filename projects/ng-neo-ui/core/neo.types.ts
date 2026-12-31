/** Visual variant of neo-button. */
export type NeoButtonVariant =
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
/** Screen position and size of neo-modal. */
export type NeoModalPosition = 'center' | 'left' | 'right' | 'full';
/** Corner radius used by neo components. */
export type NeoRadius = 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
/** Radius with the pill shape. Only for button, input and tab buttons. */
export type NeoFullRadius = NeoRadius | 'full';
/** Screen width breakpoint keys for responsiveSizeOptions. */
export type NeoBreakpoint = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
/**
 * Size per screen width. A key applies from its breakpoint width and up.
 * `base` applies below `xs`. A missing key keeps the next smaller size.
 */
export type NeoResponsiveSizeOptions = Partial<
  Record<'base' | NeoBreakpoint, NeoSize>
>;
/** Extra host classes: a class name, a space-separated list or an array of names. */
export type NeoStyleClass = string | readonly string[] | null;
/** Inline host styles: a CSS text string or a map of property names to values. */
export type NeoStyle =
  | string
  | Readonly<Record<string, string | number>>
  | null;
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
