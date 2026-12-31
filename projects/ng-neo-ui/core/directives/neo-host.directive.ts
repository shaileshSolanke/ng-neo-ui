import {
  Directive,
  ElementRef,
  Renderer2,
  computed,
  effect,
  inject,
  input,
} from '@angular/core';
import { NEO_BREAKPOINTS } from '../config/neo-breakpoints.config';
import { NEO_RESPONSIVE_SIZE_DEFAULTS } from '../config/neo-responsive.config';
import { NEO_PARENT_SIZE } from '../config/neo-size-context.config';
import type {
  NeoBreakpoint,
  NeoResponsiveSizeOptions,
  NeoSize,
  NeoStyle,
  NeoStyleClass,
} from '../neo.types';
import { NeoViewportService } from '../services/neo-viewport.service';

/** Breakpoint keys from the smallest to the largest. */
const BREAKPOINT_ORDER: readonly NeoBreakpoint[] = ['xs', 'sm', 'md', 'lg', 'xl'];

/**
 * Host options for neo components: inline styles, extra CSS classes and a
 * size that changes with the screen width. Add it to hostDirectives to expose
 * these inputs on a component.
 */
@Directive({
  selector: '[neoHost]',
  standalone: true,
})
export class NeoHostDirective {
  /** Extra CSS classes for the host element. Accepts a string or a list of names. */
  readonly styleClass = input<NeoStyleClass>(null);
  /** Inline styles for the host element. Accepts a CSS text string or a property map. */
  readonly style = input<NeoStyle>(null);
  /**
   * Size per screen width, for example `{ base: 'sm', md: 'lg' }`. A size
   * applies from its breakpoint width and up. `base` applies below `xs`.
   * When not set, the default options apply (see NEO_RESPONSIVE_SIZE_DEFAULTS).
   * Set `{}` to turn responsive sizing off and use only the component size.
   */
  readonly responsiveSizeOptions = input<NeoResponsiveSizeOptions | null>(null);

  private readonly element = inject(ElementRef<HTMLElement>).nativeElement;
  private readonly renderer = inject(Renderer2);
  private readonly viewport = inject(NeoViewportService);
  private readonly defaultOptions = inject(NEO_RESPONSIVE_SIZE_DEFAULTS);
  /** Size of the parent component. `skipSelf` skips this component's own provider. */
  private readonly parentSizeProvider = inject(NEO_PARENT_SIZE, {
    optional: true,
    skipSelf: true,
  });

  /** Classes that this directive added to the host element. */
  private appliedClasses: readonly string[] = [];
  /** Style properties that this directive set on the host element. */
  private appliedStyleProps: readonly string[] = [];

  /** Size from `responsiveSizeOptions` for the current window width. */
  readonly responsiveSize = computed<NeoSize | null>(() => {
    const options = this.responsiveSizeOptions() ?? this.defaultOptions;
    if (!options) {
      return null;
    }

    const width = this.viewport.width();
    let size = options.base ?? null;

    for (const breakpoint of BREAKPOINT_ORDER) {
      const value = options[breakpoint];
      if (value !== undefined && width >= NEO_BREAKPOINTS[breakpoint]) {
        size = value;
      }
    }

    return size;
  });

  constructor() {
    effect(() => {
      this.applyClasses(this.styleClass());
    });
    effect(() => {
      this.applyStyle(this.style());
    });
  }

  /** Size resolved by the parent component. `null` when there is no parent. */
  readonly inheritedSize = computed<NeoSize | null>(
    () => this.parentSizeProvider?.resolvedSize() ?? null,
  );

  /**
   * Returns the size to use. An explicit `responsiveSizeOptions` input wins,
   * then the parent size (`parentSize` when given, otherwise the size
   * inherited from the parent component), then the default responsive size,
   * then the given size.
   */
  resolveSize(size: NeoSize): NeoSize;
  resolveSize(size: NeoSize | null): NeoSize | null;
  resolveSize(size: NeoSize, parentSize: NeoSize | null): NeoSize;
  resolveSize(size: NeoSize | null, parentSize: NeoSize | null): NeoSize | null;
  resolveSize(
    size: NeoSize | null,
    parentSize?: NeoSize | null,
  ): NeoSize | null {
    // Per-instance options replace both the parent size and the root defaults.
    if (this.responsiveSizeOptions() !== null) {
      return this.responsiveSize() ?? size;
    }

    return (
      parentSize ?? this.inheritedSize() ?? this.responsiveSize() ?? size
    );
  }

  /**
   * Returns the responsive size when one matches, otherwise the given size.
   * Ignores the size of the parent component.
   */
  resolveOwnSize(size: NeoSize): NeoSize;
  resolveOwnSize(size: NeoSize | null): NeoSize | null;
  resolveOwnSize(size: NeoSize | null): NeoSize | null {
    return this.responsiveSize() ?? size;
  }

  /** Adds the new classes and removes the classes that are no longer set. */
  private applyClasses(value: NeoStyleClass): void {
    const next = normalizeClasses(value);

    for (const name of this.appliedClasses) {
      if (!next.includes(name)) {
        this.renderer.removeClass(this.element, name);
      }
    }

    for (const name of next) {
      if (!this.appliedClasses.includes(name)) {
        this.renderer.addClass(this.element, name);
      }
    }

    this.appliedClasses = next;
  }

  /** Replaces the inline styles that this directive set on the host element. */
  private applyStyle(value: NeoStyle): void {
    for (const prop of this.appliedStyleProps) {
      this.renderer.removeStyle(this.element, prop);
    }
    this.appliedStyleProps = [];

    if (!value) {
      return;
    }

    const entries =
      typeof value === 'string' ? parseStyleText(value) : Object.entries(value);

    for (const [prop, raw] of entries) {
      this.renderer.setStyle(this.element, prop, String(raw));
    }

    this.appliedStyleProps = entries.map(([prop]) => prop);
  }
}

/** Splits a class string or a class list into class names. */
function normalizeClasses(value: NeoStyleClass): string[] {
  if (!value) {
    return [];
  }

  const names = typeof value === 'string' ? value.split(/\s+/) : value;
  return names.map((name) => name.trim()).filter((name) => name !== '');
}

/** Parses CSS text such as `width: 100%; color: red` into property pairs. */
function parseStyleText(text: string): [string, string][] {
  const entries: [string, string][] = [];

  for (const part of text.split(';')) {
    const index = part.indexOf(':');
    if (index === -1) {
      continue;
    }

    const prop = part.slice(0, index).trim();
    const cssValue = part.slice(index + 1).trim();

    if (prop !== '' && cssValue !== '') {
      entries.push([prop, cssValue]);
    }
  }

  return entries;
}
