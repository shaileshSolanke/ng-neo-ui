import {
  DestroyRef,
  Directive,
  ElementRef,
  inject,
  input,
  numberAttribute,
} from '@angular/core';
import type {
  NeoTooltipPosition,
  NeoTooltipTrigger,
} from 'ng-neo-ui/core';

let nextTooltipId = 0;

@Directive({
  selector: '[neoTooltip]',
  standalone: true,
  host: {
    '(mouseenter)': 'onEnter()',
    '(mouseleave)': 'onLeave()',
    '(focusin)': 'onEnter()',
    '(focusout)': 'onLeave()',
    '(click)': 'onClick()',
    '(keydown.escape)': 'onEscape()',
  },
})
export class NeoTooltipDirective {
  /** Text shown in the tooltip. */
  readonly neoTooltip = input('');
  /** Side of the element where the tooltip shows. */
  readonly tooltipPosition = input<NeoTooltipPosition>('top');
  /** Delay in milliseconds before the tooltip shows. */
  readonly tooltipDelay = input(150, { transform: numberAttribute });
  /** What shows the tooltip: `hover` (also keyboard focus) or `click`. */
  readonly tooltipTrigger = input<NeoTooltipTrigger>('hover');

  private readonly elementRef = inject(ElementRef<HTMLElement>);
  private bubble: HTMLElement | null = null;
  private showTimer: ReturnType<typeof setTimeout> | null = null;
  private shown = false;

  private readonly onViewportChange = (): void => {
    this.positionBubble();
  };

  private readonly onDocumentClick = (event: MouseEvent): void => {
    const target = event.target as Node | null;

    if (target && this.elementRef.nativeElement.contains(target)) {
      return;
    }

    this.cancelShow();
    this.hide();
  };

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.cancelShow();
      this.hide();
    });
  }

  protected onEnter(): void {
    if (
      typeof document === 'undefined' ||
      this.tooltipTrigger() !== 'hover'
    ) {
      return;
    }

    const text = this.neoTooltip();

    if (text.trim() === '' || this.shown) {
      return;
    }

    this.cancelShow();
    const delay = Math.max(0, this.tooltipDelay());

    if (delay === 0) {
      this.show();
      return;
    }

    this.showTimer = setTimeout(() => {
      this.showTimer = null;
      this.show();
    }, delay);
  }

  protected onLeave(): void {
    if (this.tooltipTrigger() !== 'hover') {
      return;
    }

    this.cancelShow();
    this.hide();
  }

  protected onClick(): void {
    if (this.tooltipTrigger() !== 'click') {
      return;
    }

    if (this.shown) {
      this.cancelShow();
      this.hide();
      return;
    }

    this.show();
  }

  protected onEscape(): void {
    this.cancelShow();
    this.hide();
  }

  private show(): void {
    const text = this.neoTooltip();

    if (text.trim() === '') {
      return;
    }

    if (!this.bubble) {
      const bubble = document.createElement('div');
      bubble.className = 'neo-tooltip-bubble';
      bubble.id = `neo-tooltip-${++nextTooltipId}`;
      bubble.setAttribute('role', 'tooltip');
      this.bubble = bubble;
    }

    this.bubble.textContent = text;
    this.bubble.setAttribute('data-position', this.tooltipPosition());

    if (!this.bubble.isConnected) {
      document.body.appendChild(this.bubble);
    }

    this.shown = true;
    this.elementRef.nativeElement.setAttribute(
      'aria-describedby',
      this.bubble.id,
    );
    this.positionBubble();

    window.addEventListener('scroll', this.onViewportChange, {
      passive: true,
      capture: true,
    });
    window.addEventListener('resize', this.onViewportChange, { passive: true });

    if (this.tooltipTrigger() === 'click') {
      document.addEventListener('click', this.onDocumentClick);
    }
  }

  private hide(): void {
    this.removeViewportListeners();
    document.removeEventListener('click', this.onDocumentClick);

    if (!this.shown) {
      return;
    }

    this.shown = false;
    this.elementRef.nativeElement.removeAttribute('aria-describedby');
    this.bubble?.remove();
  }

  private cancelShow(): void {
    if (this.showTimer !== null) {
      clearTimeout(this.showTimer);
      this.showTimer = null;
    }
  }

  private removeViewportListeners(): void {
    if (typeof window === 'undefined') {
      return;
    }

    window.removeEventListener('scroll', this.onViewportChange, true);
    window.removeEventListener('resize', this.onViewportChange);
  }

  private positionBubble(): void {
    const bubble = this.bubble;

    if (!bubble || typeof window === 'undefined') {
      return;
    }

    const rect = this.elementRef.nativeElement.getBoundingClientRect();
    const width = bubble.offsetWidth;
    const height = bubble.offsetHeight;
    const gap = 8;
    const margin = 8;
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    let position = this.tooltipPosition();

    if (position === 'top' && rect.top - height - gap < margin) {
      position = 'bottom';
    } else if (
      position === 'bottom' &&
      rect.bottom + height + gap > viewportHeight - margin
    ) {
      position = 'top';
    } else if (position === 'left' && rect.left - width - gap < margin) {
      position = 'right';
    } else if (
      position === 'right' &&
      rect.right + width + gap > viewportWidth - margin
    ) {
      position = 'left';
    }

    let left = rect.left + rect.width / 2 - width / 2;
    let top = rect.top + rect.height / 2 - height / 2;

    if (position === 'top' || position === 'bottom') {
      top =
        position === 'top' ? rect.top - height - gap : rect.bottom + gap;
      left = Math.min(
        Math.max(left, margin),
        Math.max(margin, viewportWidth - width - margin),
      );
    } else {
      left =
        position === 'left' ? rect.left - width - gap : rect.right + gap;
      top = Math.min(
        Math.max(top, margin),
        Math.max(margin, viewportHeight - height - margin),
      );
    }

    bubble.setAttribute('data-position', position);
    bubble.style.left = `${Math.round(left)}px`;
    bubble.style.top = `${Math.round(top)}px`;
  }
}
