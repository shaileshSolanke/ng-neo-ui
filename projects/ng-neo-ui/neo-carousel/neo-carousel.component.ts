import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  contentChildren,
  effect,
  forwardRef,
  inject,
  input,
  model,
  numberAttribute,
  signal,
  booleanAttribute,
} from '@angular/core';
import {
  NEO_COMPONENT,
  NEO_PARENT_SIZE,
  NeoComponentDirective,
  NeoHostDirective,
} from 'ng-neo-ui/core';
import { NeoCardComponent } from 'ng-neo-ui/neo-card';
import type {
  NeoContainerPadding,
  NeoFullRadius,
  NeoSize,
  NeoSizeProvider,
} from 'ng-neo-ui/core';
import { NeoCarouselControlsComponent } from './components/neo-carousel-controls.component';
import { NeoCarouselIndicatorComponent } from './components/neo-carousel-indicator.component';
import { NeoCarouselSlideComponent } from './components/neo-carousel-slide.component';

/**
 * Carousel component. Shows a window of neo-carousel-slide children with
 * optional controls, slide counter, keyboard support and autoplay.
 */
@Component({
  selector: 'neo-carousel',
  standalone: true,
  imports: [
    NgTemplateOutlet,
    NeoCardComponent,
    NeoCarouselControlsComponent,
    NeoCarouselIndicatorComponent,
  ],
  templateUrl: './neo-carousel.component.html',
  styleUrl: './neo-carousel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  hostDirectives: [
    NeoComponentDirective,
    {
      directive: NeoHostDirective,
      inputs: ['style', 'styleClass', 'responsiveSizeOptions'],
    },
  ],
  providers: [
    { provide: NEO_COMPONENT, useValue: 'carousel' },
    {
      provide: NEO_PARENT_SIZE,
      useExisting: forwardRef(() => NeoCarouselComponent),
    },
  ],
  host: {
    class: 'neo-text',
    role: 'region',
    'aria-roledescription': 'carousel',
    '[attr.data-size]': 'resolvedSize()',
    '(keydown)': 'onKeydown($event)',
  },
})
export class NeoCarouselComponent implements NeoSizeProvider {
  /** Host options: inline style, extra classes and responsive size. */
  protected readonly neoHost = inject(NeoHostDirective);

  /** Index of the active slide. Bind with `[(active)]` to update it. */
  readonly active = model(0);
  /** When true, next and previous wrap around the first and last slide. */
  readonly loop = input(true, { transform: booleanAttribute });
  /** Show the previous and next buttons. */
  readonly showControls = input(true, { transform: booleanAttribute });
  /** Show the slide counter at the bottom. */
  readonly showIndicators = input(true, { transform: booleanAttribute });
  /** Number of slides shown at the same time. Default is 1. */
  readonly visible = input(1, { transform: numberAttribute });
  /** When true, the carousel moves to the next slide after each interval. */
  readonly autoplay = input(false, { transform: booleanAttribute });
  /** Time in milliseconds between automatic slide changes. Default is 3000. */
  readonly interval = input(3000, { transform: numberAttribute });
  /** Padding of the card inside each slide. Default is md. */
  readonly padding = input<NeoContainerPadding>('md');
  /** Font size of the carousel and its parts. */
  readonly size = input<NeoSize>('md');
  /** Resolved size of the carousel, passed to slides, controls and indicators. */
  readonly resolvedSize = computed(() => this.neoHost.resolveSize(this.size()));
  /** Corner radius of the carousel control buttons. */
  readonly controlsRadius = input<NeoFullRadius>('md');

  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    const destroyRef = inject(DestroyRef);

    // Start or stop the autoplay timer when its inputs or the active slide change.
    effect(() => {
      const autoplay = this.autoplay();
      const interval = this.interval();
      const count = this.slides().length;
      // Restart the timer after each slide change, including manual changes.
      this.activeIndex();
      this.stopTimer();

      if (!autoplay || count === 0) {
        return;
      }

      const delay =
        Number.isFinite(interval) && interval > 0 ? interval : 3000;
      this.timer = setInterval(() => this.advance(), delay);
    });

    destroyRef.onDestroy(() => this.stopTimer());

    // Pass the carousel size to each slide.
    effect(
      () => {
        const size = this.resolvedSize();
        for (const slide of this.slides()) {
          slide.carouselSize.set(size);
        }
      },
      { allowSignalWrites: true },
    );
  }

  /** Slide children in template order. */
  protected readonly slides = contentChildren(NeoCarouselSlideComponent);
  /** Toggles between two keyframe names so every visible slide animates again. */
  protected readonly slideAlt = signal(false);
  /** Side the visible slides enter from. Next enters from the right. */
  protected readonly direction = signal<'next' | 'previous'>('next');

  /** `visible` clamped to a whole number from 1 to the slide count. */
  protected readonly visibleCount = computed(() => {
    const count = this.slides().length;
    const value = Number.isFinite(this.visible()) ? Math.floor(this.visible()) : 1;
    return Math.min(Math.max(value, 1), Math.max(count, 1));
  });

  /** Highest index the window can start at. */
  private readonly maxStart = computed(() => {
    const count = this.slides().length;
    if (count === 0) {
      return 0;
    }

    return this.loop() ? count - 1 : Math.max(count - this.visibleCount(), 0);
  });

  /** First visible slide index, clamped to the valid range. */
  protected readonly activeIndex = computed(() => {
    const count = this.slides().length;
    if (count === 0) {
      return -1;
    }

    return Math.min(Math.max(this.active(), 0), this.maxStart());
  });

  /** Counter text such as `007/126`. Both numbers have the same width. */
  protected readonly slideCounter = computed(() => {
    const count = this.slides().length;
    const current = count === 0 ? 0 : this.activeIndex() + 1;
    const width = String(count).length;
    return `${String(current).padStart(width, '0')}/${String(count).padStart(width, '0')}`;
  });

  /** True when the slide at this index is in the visible window. */
  protected isVisible(index: number): boolean {
    const count = this.slides().length;
    const start = this.activeIndex();
    if (count === 0 || start < 0) {
      return false;
    }

    const visible = this.visibleCount();
    if (visible >= count) {
      return true;
    }

    if (this.loop()) {
      return (((index - start) % count) + count) % count < visible;
    }

    return index >= start && index < start + visible;
  }

  /** Moves to the next slide, or to the first slide when looping at the end. */
  private advance(): void {
    const index = this.activeIndex();
    if (index < this.maxStart()) {
      this.moveTo(index + 1);
    } else if (this.loop()) {
      this.moveTo(0);
    }
  }

  /** Stops the autoplay timer if it is active. */
  private stopTimer(): void {
    if (this.timer !== undefined) {
      clearInterval(this.timer);
      this.timer = undefined;
    }
  }

  /** Moves to the slide at this index, clamped to the valid range. */
  protected select(index: number): void {
    if (this.slides().length === 0) {
      return;
    }

    this.moveTo(Math.min(Math.max(index, 0), this.maxStart()));
  }

  /** Shows the next slide, or wraps to the start when looping. */
  protected next(): void {
    if (this.slides().length === 0) {
      return;
    }

    const index = this.activeIndex();
    if (index < this.maxStart()) {
      this.moveTo(index + 1);
    } else if (this.loop()) {
      this.moveTo(0);
    }
  }

  /** Shows the previous slide, or wraps to the end when looping. */
  protected previous(): void {
    if (this.slides().length === 0) {
      return;
    }

    const index = this.activeIndex();
    if (index > 0) {
      this.moveTo(index - 1);
    } else if (this.loop()) {
      this.moveTo(this.maxStart());
    }
  }

  /** Changes the active slide and sets the enter direction and animation key. */
  private moveTo(index: number): void {
    this.direction.set(index < this.activeIndex() ? 'previous' : 'next');
    this.slideAlt.update((value) => !value);
    this.active.set(index);
  }

  /** True when the carousel can move to a previous slide. */
  protected canPrevious(): boolean {
    return this.loop() || this.activeIndex() > 0;
  }

  /** True when the carousel can move to a next slide. */
  protected canNext(): boolean {
    return this.loop() || this.activeIndex() < this.maxStart();
  }

  /** Moves the carousel with the arrow, Home and End keys. */
  protected onKeydown(event: KeyboardEvent): void {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      this.next();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      this.previous();
    } else if (event.key === 'Home') {
      event.preventDefault();
      this.select(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      this.select(this.slides().length - 1);
    }
  }
}
